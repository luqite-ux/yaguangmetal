# Content Maintenance Scope

- Customer: 江苏亚光金属制品有限公司 (Jiangsu Yaguang Metal Products Co., Ltd.)
- Tenant ID: 75225583-f223-467e-b621-488cd56efa26
- Formal domain: yaguangmetal.com
- Site Content v3 adapter: v1 with HMAC one-time preview sessions (`__Host-hq-site-preview`)
- Editable modules:
  - `home.hero`: homepage primary banner eyebrow, heading (with typography controls), description, primary & secondary CTAs
  - `home.seo`: homepage localized SEO title and meta description
- Structured backend modules (managed in dedicated tenant tables):
  - Product catalog (`products`, `product_categories`, `product_seo`) — 4 categories & 20 canonical SKUs
  - News dispatches (`articles`, `article_order`) — bounded tenant query with empty-state handling
  - Site settings, translation profile, 17 individual certificates, 6 OEM programs & verified facility/lab galleries (`tenants.extra_settings`)
  - Inquiry submissions with per-form HMAC 4-char SVG CAPTCHA (`inquiries`, `inquiry_captchas`)
