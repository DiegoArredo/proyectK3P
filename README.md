# Plantilla 3: Estilo Mainline White-Label (Astro 7 + Tailwind CSS 4)

Plantilla One-Page reutilizable inspirada en el diseño arquitectónico de **Mainline**, completamente reescrita en **Astro 7 puro + Tailwind CSS 4 + JavaScript estándar** (solo 3 dependencias, **0 React**, **0 bloat**), con **modo claro/oscuro persistente** y arquitectura *white-label* lista para clonar y adaptar a cualquier empresa en menos de 15 minutos.

Incluye una demo funcional completa en español de Chile (**Norte Studio**, estudio de diseño web, branding y estrategia digital en Providencia, Santiago).

---

## Rubros ideales para esta plantilla

- **Agencias y estudios creativos:** diseño web, branding, marketing, producción audiovisual.
- **Consultoras y servicios B2B:** arquitectura, ingeniería, estudios jurídicos, consultoría financiera o comercial.
- **Tecnología y software:** desarrollo a medida, automatización, soporte TI, integradores para pymes.

---

## Arquitectura (separación total de datos, tema y componentes)

```text
src/
├── data/siteData.js               # 1. Única fuente de verdad (textos, planes, reseñas, FAQ, WhatsApp)
├── styles/global.css              # 2. Tema Claro/Oscuro en Tailwind v4 (`--brand-*` -> `@theme inline`)
├── utils/whatsapp.js              # Helper buildWhatsAppUrl(phone, message) con encodeURIComponent()
├── layouts/BaseLayout.astro       # HTML base, Google Fonts (DM Sans + Inter + JetBrains Mono), SEO/OG y anti-FOUC
├── components/
│   ├── Background.astro           # Marco degradado superior/inferior estilo Mainline
│   ├── DashedLine.astro           # Líneas punteadas difuminadas horizontales/verticales
│   ├── Navbar.astro               # Barra flotante pill + toggle Claro/Oscuro + menú móvil
│   ├── Hero.astro                 # Hero split + 4 pilares + fotografía panorámica (fetchpriority="high")
│   ├── ClientsStrip.astro         # Franja tipográfica de marcas/clientes (sin requerir SVGs)
│   ├── FeaturedPillars.astro      # Tarjeta unificada de 3 columnas divididas por DashedLine
│   ├── BentoCapabilities.astro    # Grilla asimétrica 2+3 delimitada por líneas punteadas
│   ├── Testimonials.astro         # Tarjetas editoriales con foto (swipe nativo en móvil, 0 JS)
│   ├── Pricing.astro              # 3 planes + switch opcional Proyecto/Mensual + WhatsApp por plan
│   ├── Faq.astro                  # 2 columnas categorizadas con `<details>`/`<summary>` (0 JS)
│   ├── Footer.astro               # CTA centrado + redes + marca de agua gigante dinámica
│   └── WhatsAppFloat.astro        # Botón flotante accesible
└── pages/index.astro              # Ensambla la página completa
```

---

## Comandos locales

Requisitos: **Node.js 22+**. *(En Windows PowerShell, usa `npm.cmd` si `npm.ps1` está bloqueado por política de scripts.)*

```bash
# Instalar dependencias
npm install

# Servidor local con recarga instantánea (http://localhost:4321)
npm run dev

# Compilar sitio estático en dist/
npm run build

# Previsualizar el build compilado
npm run preview
```

---

## Cómo adaptar esta plantilla a un cliente en menos de 15 minutos

1. **Edita `src/data/siteData.js` (8 min):**
   - `seo`: título, descripción, `ogImage` (`1200×630`) y `siteUrl`.
   - `business`: nombre, `shortWordmark` (texto de la marca de agua gigante en el footer), WhatsApp en formato **`569XXXXXXXX`**, correo, ubicación, horario y redes sociales (`null` en las que no use).
   - `hero`, `clients`, `featured`, `capabilities`, `testimonials`, `pricing`, `faqCategories` y `footerCta`.
   - Si el cliente no usa doble modalidad de precios, pon `pricing.toggle.enabled = false` y el switch se ocultará automáticamente.
2. **Cambia el color de marca en `src/styles/global.css` (2 min):**
   - Ajusta `--brand-tint` (el brillo característico de los marcos `<Background>`, plan destacado y marca de agua) y `--brand-primary` tanto en `:root` (claro) como en `.dark` (oscuro).
   - Actualiza `public/favicon.svg` si deseas cambiar el ícono de pestaña.
3. **Reemplaza imágenes (3 min):**
   - Cambia `hero.image`, las 3 fotos de `featured.items` y las 3 de `testimonials` por material del cliente en `public/images/` o URLs optimizadas.
4. **Verifica el build y el modo móvil (2 min):**
   - Corre `npm run build` y revisa `http://localhost:4321` en modo claro, modo oscuro y ancho de celular **`390px`**.

---

## Subir esta Plantilla 3 a un repositorio Git nuevo

Esta carpeta quedó sin `.git/` para que puedas inicializar su repositorio privado independiente:

```powershell
git init
git branch -M main
git add .
git commit -m "feat: inicializar plantilla 3 estilo Mainline white-label (Astro 7 + Tailwind 4)"
git remote add origin https://github.com/TU-USUARIO/tu-repo-plantilla-3.git
git push -u origin main
```

---

## Despliegue gratuito en Cloudflare (Workers o Pages)

Este proyecto ya viene preconfigurado con `.nvmrc` (Node 22), `wrangler.jsonc` (`assets.directory: "./dist"`) y CSS inline para desplegar sin fricción y con costo `$0` mensual.

### Opción A: Cloudflare Workers (Static Assets — interfaz nueva por defecto)
1. Sube tu repositorio a **GitHub** (o GitLab).
2. Entra a [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages → Create → Import a repository**.
3. Asegúrate de que `"name"` en `wrangler.jsonc` coincida exactamente con el nombre de tu Worker en Cloudflare.
4. En **Build configuration** usa:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
5. Haz clic en **Deploy**.

### Opción B: Cloudflare Pages
1. Ve a [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Selecciona el repositorio y configura:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Haz clic en **Save and Deploy**.

### Dominio propio `.cl` y HTTPS (recomendado)
- Agrega tu dominio en **Settings → Domains & Routes → Add Custom Domain**.
- En tu dominio en Cloudflare, activa **SSL/TLS → Edge Certificates → Always Use HTTPS**.
- Actualiza `seo.siteUrl` y `seo.ogImage` en `src/data/siteData.js`.
