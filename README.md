<div align="center">

![WebMorrow — Build What's Next](./public/readme/webmorrow-hero.svg)

<img src="./public/brand/logo.svg" width="92" alt="WebMorrow logo" />

# WEBMORROW

### The future is digital. We engineer it.

An immersive digital studio experience built with expressive typography, real project work, interactive 3D, cinematic motion and production-minded engineering.

[![Next.js](https://img.shields.io/badge/Next.js-16-050505?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-Interactive_3D-050505?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Enquiries-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

**Built by Engineers. Designed for Growth.**

</div>

---

## The experience

WebMorrow is not a template-style agency landing page. The website is designed as the studio's strongest demonstration: a fast, responsive and cinematic interface that makes engineering feel tangible.

- Interactive 3D WebMorrow sculpture with cursor-responsive motion
- Large editorial typography using Space Grotesk, Inter and JetBrains Mono
- Animated engineering console and production-system visual language
- Four real project showcases using original screenshots and verified live links
- Detailed project case studies with previous/next navigation
- Ten-step website brief configurator with contact-form handoff
- Template-based live business concept generator
- Validated enquiry API with an honest unconfigured fallback
- Protected Supabase-powered enquiry dashboard foundation
- Responsive navigation, reduced-motion support and semantic structure

## Selected live work

<table>
  <tr>
    <td width="50%">
      <a href="https://www.codepathlearning.co.in/"><img src="./public/projects/codepath-learning/hero.png" alt="CodePath Learning website" /></a>
      <h3>CodePath Learning</h3>
      <p>Programming education platform for live classes, guided practice and beginner-friendly learning.</p>
      <a href="https://www.codepathlearning.co.in/"><strong>Visit live website</strong></a>
    </td>
    <td width="50%">
      <a href="https://foodie-hub-swart.vercel.app/"><img src="./public/projects/foodiehub/hero.png" alt="FoodieHub website" /></a>
      <h3>FoodieHub</h3>
      <p>A responsive food-discovery experience with menus, categories and restaurant browsing.</p>
      <a href="https://foodie-hub-swart.vercel.app/"><strong>Visit live website</strong></a>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://spotify-clone-one-mu-70.vercel.app/"><img src="./public/projects/beatflow/hero.png" alt="BeatFlow music application" /></a>
      <h3>BeatFlow</h3>
      <p>An independent Spotify-inspired educational project with search, previews and playlists.</p>
      <a href="https://spotify-clone-one-mu-70.vercel.app/"><strong>Visit live website</strong></a>
    </td>
    <td width="50%">
      <a href="https://seva-setu-final.vercel.app/"><img src="./public/projects/sevasetu/hero.png" alt="SevaSetu citizen services portal" /></a>
      <h3>SevaSetu</h3>
      <p>A citizen-focused scheme discovery experience. It is not an official government website.</p>
      <a href="https://seva-setu-final.vercel.app/"><strong>Visit live website</strong></a>
    </td>
  </tr>
</table>

## Engineering stack

```text
INTERFACE       Next.js App Router · React 19 · TypeScript · Tailwind CSS
MOTION          GSAP · Motion · CSS keyframes · reduced-motion fallbacks
IMMERSION       React Three Fiber · Three.js · Drei
DATA            Supabase · Row Level Security · Zod validation
QUALITY         ESLint · TypeScript checks · production build verification
```

## System map

```mermaid
flowchart LR
    V[Visitor] --> UI[WebMorrow Experience]
    UI --> W[Real Project Work]
    UI --> B[Project Configurator]
    UI --> P[Concept Preview]
    B --> C[Contact Enquiry]
    P --> C
    C --> Z[Zod Validation]
    Z --> S[(Supabase)]
    S --> A[Protected Admin]
```

## Project structure

```text
app/                 Routes, metadata, API and case studies
components/          Hero, 3D, motion, portfolio and interactive features
data/                Centralized brand, project, service and industry data
lib/                 Validation and Supabase clients
public/brand/        Official WebMorrow identity
public/projects/     Original project screenshots
supabase/            Database schema and RLS policies
```

## Run locally

```bash
git clone https://github.com/khushisoni2004/WEBMORROW.git
cd WEBMORROW
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment configuration

```env
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_BUSINESS_EMAIL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Only configured contact channels are displayed. If Supabase is unavailable, the API returns a truthful `503` response—successful submissions are never simulated.

## Supabase setup

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL editor.
3. Add the project URL and anonymous key to `.env.local`.
4. Create authorized admin users through Supabase Authentication.
5. Open `/admin` to manage the project pipeline.

The browser never receives a service-role credential. Row-level security permits public enquiry creation while reads and status updates require authenticated access.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The production build uses the supported Webpack builder for repeatable cross-environment output.

---

<div align="center">

### WEB + TOMORROW

## Build What's Next.

Made in Itarsi, Madhya Pradesh — engineered for businesses beyond boundaries.

</div>
