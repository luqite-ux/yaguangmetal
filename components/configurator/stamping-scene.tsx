'use client'

import { useEffect, useRef } from 'react'
import type * as ThreeNS from 'three'
import { getFinish, type FinishId, type PartProfile } from '@/lib/configurator'

export interface SeekCommand {
  p: number
  instant: boolean
  nonce: number
}

interface StampingSceneProps {
  part: PartProfile
  gauge: number
  finish: FinishId
  playing: boolean
  seek: SeekCommand
  onStep: (step: number) => void
  onDone: () => void
  onReady: () => void
  onUnavailable: () => void
}

type Three = typeof ThreeNS

interface ModelApi {
  group: ThreeNS.Group
  update: (p: number) => void
  dispose: () => void
  radius: number
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const sub = (p: number, from: number, to: number) => clamp01((p - from) / (to - from))

function buildModel(THREE: Three, part: PartProfile, gauge: number, finishId: FinishId): ModelApi {
  const finish = getFinish(finishId)
  const L = part.length / 100
  const W = part.width / 100
  const th = 0.05 + ((gauge - 0.3) / 1.7) * 0.15
  const fh = part.flangeVisual

  const group = new THREE.Group()
  const disposables: { dispose: () => void }[] = []

  const rawColor = new THREE.Color('#c3c9d0')
  const finishColor = new THREE.Color(finish.color)
  const material = new THREE.MeshStandardMaterial({
    color: rawColor.clone(),
    metalness: 0.85,
    roughness: 0.4,
    envMapIntensity: 0.9,
  })
  disposables.push(material)

  const mover = new THREE.Group()
  group.add(mover)

  // Flat blank (steps 1–2)
  const blankGeo = new THREE.BoxGeometry(L, th, W)
  disposables.push(blankGeo)
  const blank = new THREE.Mesh(blankGeo, material)
  blank.castShadow = true
  blank.receiveShadow = true
  blank.position.y = th / 2
  mover.add(blank)

  // Punched plate (step 3+)
  const shape = new THREE.Shape()
  shape.moveTo(-L / 2, -W / 2)
  shape.lineTo(L / 2, -W / 2)
  shape.lineTo(L / 2, W / 2)
  shape.lineTo(-L / 2, W / 2)
  shape.closePath()
  part.holes.forEach((h) => {
    const path = new THREE.Path()
    path.absarc(h.x, h.z, h.r, 0, Math.PI * 2, true)
    shape.holes.push(path)
  })
  const holedGeo = new THREE.ExtrudeGeometry(shape, { depth: th, bevelEnabled: false, curveSegments: 20 })
  holedGeo.rotateX(Math.PI / 2)
  holedGeo.translate(0, th, 0)
  disposables.push(holedGeo)
  const holed = new THREE.Mesh(holedGeo, material)
  holed.castShadow = true
  holed.receiveShadow = true
  holed.visible = false
  mover.add(holed)

  // Ribs
  const ribMeshes: { g: ThreeNS.Group; delay: number }[] = []
  const ribRadius = 0.055
  part.ribs.forEach((r, i) => {
    const geo = new THREE.CapsuleGeometry(ribRadius, r.len, 6, 16)
    disposables.push(geo)
    const mesh = new THREE.Mesh(geo, material)
    mesh.castShadow = true
    mesh.rotation.z = Math.PI / 2
    if (r.axis === 'z') mesh.rotation.y = Math.PI / 2
    const wrap = new THREE.Group()
    wrap.position.set(r.x, th, r.z)
    mesh.scale.set(1, 1, 0.55)
    wrap.add(mesh)
    wrap.scale.y = 0.001
    mover.add(wrap)
    ribMeshes.push({ g: wrap, delay: i * 0.08 })
  })

  // Louvers
  const louverGeo = new THREE.BoxGeometry(0.06, 0.02, Math.min(W * 0.6, 1.2))
  disposables.push(louverGeo)
  const louverMeshes: { m: ThreeNS.Mesh; delay: number }[] = []
  part.louvers.forEach((cluster) => {
    for (let i = 0; i < cluster.count; i++) {
      const m = new THREE.Mesh(louverGeo, material)
      m.castShadow = true
      const offset = (i - (cluster.count - 1) / 2) * cluster.spacing
      m.position.set(cluster.x + offset, th + 0.001, cluster.z)
      m.rotation.z = -0.5
      m.scale.set(1, 0.001, 1)
      mover.add(m)
      louverMeshes.push({ m, delay: i * 0.05 })
    }
  })

  // Flanges (hinged)
  const flangeDefs: { edge: string; hinge: ThreeNS.Group; delay: number }[] = []
  const makeFlange = (edge: 'front' | 'back' | 'left' | 'right', delay: number) => {
    const alongX = edge === 'front' || edge === 'back'
    const length = alongX ? L : W
    const geo = new THREE.BoxGeometry(alongX ? length : fh, th, alongX ? fh : length)
    disposables.push(geo)
    const mesh = new THREE.Mesh(geo, material)
    mesh.castShadow = true
    mesh.receiveShadow = true
    const hinge = new THREE.Group()
    if (edge === 'front') {
      hinge.position.set(0, th / 2, W / 2)
      mesh.position.set(0, 0, fh / 2)
    } else if (edge === 'back') {
      hinge.position.set(0, th / 2, -W / 2)
      mesh.position.set(0, 0, -fh / 2)
    } else if (edge === 'right') {
      hinge.position.set(L / 2, th / 2, 0)
      mesh.position.set(fh / 2, 0, 0)
    } else {
      hinge.position.set(-L / 2, th / 2, 0)
      mesh.position.set(-fh / 2, 0, 0)
    }
    hinge.add(mesh)
    hinge.visible = false
    mover.add(hinge)
    flangeDefs.push({ edge, hinge, delay })
  }
  part.flanges.forEach((e, i) => makeFlange(e, i * 0.1))

  // Outline of the blank on the floor
  const outlinePts = [
    new THREE.Vector3(-L / 2, 0.002, -W / 2),
    new THREE.Vector3(L / 2, 0.002, -W / 2),
    new THREE.Vector3(L / 2, 0.002, W / 2),
    new THREE.Vector3(-L / 2, 0.002, W / 2),
  ]
  const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePts)
  const outlineMat = new THREE.LineDashedMaterial({ color: '#94a3b8', dashSize: 0.14, gapSize: 0.1, transparent: true, opacity: 0.8 })
  const outline = new THREE.LineLoop(outlineGeo, outlineMat)
  outline.computeLineDistances()
  group.add(outline)
  disposables.push(outlineGeo, outlineMat)

  // OQC sweep bar
  const scanGeo = new THREE.BoxGeometry(0.035, fh + 0.5, W + 0.5)
  const scanMat = new THREE.MeshBasicMaterial({ color: '#dc1e1e', transparent: true, opacity: 0.55 })
  const scan = new THREE.Mesh(scanGeo, scanMat)
  scan.visible = false
  group.add(scan)
  disposables.push(scanGeo, scanMat)

  const radius = Math.hypot(L, W) / 2 + fh * 0.6 + 0.4

  const update = (p: number) => {
    // Step 1 — blank enters
    const s1 = easeOut(sub(p, 0, 1))
    mover.position.x = (1 - s1) * -L * 0.9
    mover.position.y = (1 - s1) * 0.35
    mover.visible = p > 0.001
    outlineMat.opacity = 0.8 * (1 - sub(p, 2.6, 3.2) * 0.6)

    // Step 2 — ribs and louvers extrude
    ribMeshes.forEach(({ g, delay }) => {
      const t = easeOut(sub(p, 1 + delay, 1.8 + delay))
      g.scale.y = Math.max(0.001, t)
      g.visible = t > 0.002
    })
    louverMeshes.forEach(({ m, delay }) => {
      const t = easeOut(sub(p, 1.2 + delay, 1.9 + delay))
      m.scale.y = Math.max(0.001, t * 5)
      m.position.y = th + 0.01 * t
      m.visible = t > 0.002
    })

    // Step 3 — punch & fold
    const punched = p > 2.12
    holed.visible = punched
    blank.visible = !punched
    flangeDefs.forEach(({ edge, hinge, delay }) => {
      const t = easeInOut(sub(p, 2.25 + delay, 2.95 + delay))
      hinge.visible = p > 2.2
      const a = t * (Math.PI / 2)
      hinge.rotation.set(0, 0, 0)
      if (edge === 'front') hinge.rotation.x = -a
      else if (edge === 'back') hinge.rotation.x = a
      else if (edge === 'right') hinge.rotation.z = a
      else hinge.rotation.z = -a
    })

    // Step 4 — finish + sweep
    const coat = easeInOut(sub(p, 3, 3.55))
    material.color.copy(rawColor).lerp(finishColor, coat)
    material.metalness = 0.85 + (finish.metalness - 0.85) * coat
    material.roughness = 0.4 + (finish.roughness - 0.4) * coat

    const sweepT = sub(p, 3.5, 4)
    scan.visible = sweepT > 0 && sweepT < 1
    scan.position.set(-L / 2 - 0.2 + sweepT * (L + 0.4), (fh + 0.5) / 2, 0)
  }

  update(0)

  return {
    group,
    update,
    radius,
    dispose: () => disposables.forEach((d) => d.dispose()),
  }
}

export function StampingScene(props: StampingSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const propsRef = useRef(props)
  propsRef.current = props

  const ctxRef = useRef<{
    THREE: Three
    scene: ThreeNS.Scene
    camera: ThreeNS.PerspectiveCamera
    controls: { target: ThreeNS.Vector3; update: () => void }
    keyLight: ThreeNS.DirectionalLight
    resize: () => void
    model: ModelApi | null
    p: number
    target: number
    lastStep: number
    done: boolean
  } | null>(null)
  const readyRef = useRef(false)

  // Initialise renderer once
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let disposed = false
    let raf = 0
    let cleanup: (() => void) | null = null

    ;(async () => {
      try {
        const THREE = await import('three')
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js')
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
        if (disposed) return

        const testCanvas = document.createElement('canvas')
        const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
        if (!gl) throw new Error('WebGL unavailable')

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setClearColor(0xffffff, 0)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.05
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFSoftShadowMap
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        container.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const pmrem = new THREE.PMREMGenerator(renderer)
        const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
        scene.environment = envTexture

        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
        camera.position.set(10, 8, 12)

        scene.add(new THREE.HemisphereLight(0xffffff, 0xe8edf3, 0.65))

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.1)
        keyLight.position.set(6, 11, 7)
        keyLight.castShadow = true
        keyLight.shadow.mapSize.set(2048, 2048)
        keyLight.shadow.radius = 6
        keyLight.shadow.bias = -0.0004
        scene.add(keyLight)

        const rimLight = new THREE.DirectionalLight(0xdfe8f5, 1.1)
        rimLight.position.set(-8, 5, -7)
        scene.add(rimLight)

        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(60, 60),
          new THREE.ShadowMaterial({ color: '#0f172a', opacity: 0.16 }),
        )
        floor.rotation.x = -Math.PI / 2
        floor.receiveShadow = true
        scene.add(floor)

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.enablePan = false
        controls.enableZoom = false
        controls.minPolarAngle = Math.PI * 0.18
        controls.maxPolarAngle = Math.PI * 0.46
        controls.minAzimuthAngle = -Math.PI * 0.2
        controls.maxAzimuthAngle = Math.PI * 0.6
        controls.target.set(0, 0.32, 0)
        renderer.domElement.style.touchAction = 'pan-y'
        renderer.domElement.style.cursor = 'grab'

        const ctx = {
          THREE,
          scene,
          camera,
          controls,
          keyLight,
          model: null as ModelApi | null,
          p: 0,
          target: 0,
          lastStep: 0,
          done: false,
          resize: () => {},
        }

        const fitCamera = () => {
          const w = container.clientWidth || 1
          const h = container.clientHeight || 1
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          const r = ctx.model?.radius ?? 5
          const fov = (camera.fov * Math.PI) / 180
          const vFit = r / Math.sin(fov / 2)
          const hFit = r / (Math.sin(fov / 2) * Math.min(camera.aspect, 1.6))
          const dist = Math.max(vFit * 0.9, hFit * 1.0)
          const dir = new THREE.Vector3(1, 0.85, 1.2).normalize()
          camera.position.copy(dir.multiplyScalar(dist)).add(controls.target)
          camera.updateProjectionMatrix()
          const s = r + 2
          const cam = keyLight.shadow.camera
          cam.left = -s
          cam.right = s
          cam.top = s
          cam.bottom = -s
          cam.near = 1
          cam.far = 40
          cam.updateProjectionMatrix()
        }
        ctx.resize = fitCamera
        ctxRef.current = ctx

        const ro = new ResizeObserver(fitCamera)
        ro.observe(container)

        let visible = true
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
        })
        io.observe(container)

        let last = performance.now()
        const tick = (now: number) => {
          raf = requestAnimationFrame(tick)
          const dt = Math.min(0.05, (now - last) / 1000)
          last = now
          if (!visible) return

          const cur = propsRef.current
          if (ctx.model) {
            if (cur.playing) {
              ctx.p = Math.min(4, ctx.p + dt * 0.3)
              if (ctx.p >= 4 && !ctx.done) {
                ctx.done = true
                cur.onDone()
              }
            } else {
              const diff = ctx.target - ctx.p
              if (Math.abs(diff) > 0.0005) {
                const stepSize = Math.max(Math.abs(diff) * 4.5, 0.25) * dt
                ctx.p += Math.sign(diff) * Math.min(Math.abs(diff), stepSize)
              }
            }
            ctx.model.update(ctx.p)
            const step = Math.min(4, Math.max(1, Math.ceil(ctx.p - 0.0001)))
            if (step !== ctx.lastStep) {
              ctx.lastStep = step
              cur.onStep(step)
            }
          }
          controls.update()
          renderer.render(scene, camera)
        }
        raf = requestAnimationFrame(tick)

        cleanup = () => {
          cancelAnimationFrame(raf)
          ro.disconnect()
          io.disconnect()
          controls.dispose()
          ctx.model?.dispose()
          envTexture.dispose()
          pmrem.dispose()
          renderer.dispose()
          if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement)
          ctxRef.current = null
          readyRef.current = false
        }

        // Build initial model
        const cur = propsRef.current
        ctx.model = buildModel(THREE, cur.part, cur.gauge, cur.finish)
        scene.add(ctx.model.group)
        fitCamera()
        readyRef.current = true
        cur.onReady()
      } catch (err) {
        console.log('[v0] 3D configurator unavailable:', err instanceof Error ? err.message : err)
        if (!disposed) propsRef.current.onUnavailable()
      }
    })()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      cleanup?.()
    }
  }, [])

  // Rebuild model when configuration changes
  useEffect(() => {
    const ctx = ctxRef.current
    if (!ctx || !readyRef.current) return
    if (ctx.model) {
      ctx.scene.remove(ctx.model.group)
      ctx.model.dispose()
    }
    ctx.model = buildModel(ctx.THREE, props.part, props.gauge, props.finish)
    ctx.scene.add(ctx.model.group)
    ctx.resize()
  }, [props.part, props.gauge, props.finish])

  // Seek commands
  useEffect(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.target = props.seek.p
    if (props.seek.instant) {
      ctx.p = props.seek.p
      ctx.done = false
    }
    if (props.seek.p < 4) ctx.done = false
  }, [props.seek])

  return <div ref={containerRef} className="absolute inset-0" aria-hidden />
}
