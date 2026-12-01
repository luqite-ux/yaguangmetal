import Image from 'next/image'
import { ImageOff } from 'lucide-react'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

interface ProductImageProps {
  product: Pick<Product, 'name' | 'image' | 'series'>
  sizes: string
  priority?: boolean
  className?: string
}

export function ProductImage({ product, sizes, priority, className }: ProductImageProps) {
  return (
    <div className={cn('relative aspect-[4/3] overflow-hidden bg-white', className)}>
      {product.image ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain p-4"
        />
      ) : (
        <div className="grid h-full place-items-center text-neutral-300">
          <div className="text-center">
            <ImageOff className="mx-auto size-12" strokeWidth={1} aria-hidden />
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em]">Photo on request</p>
          </div>
        </div>
      )}
    </div>
  )
}
