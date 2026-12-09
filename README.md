# MQ-Akademik — School Academic Management System

Platform sistem informasi akademik berbasis web untuk **Sekolah MQ (SD & SMP)** dengan stack 100% layanan gratis:

- **Frontend:** React + TypeScript + Vite + Tailwind CSS → **Cloudflare Pages** (Gratis)
- **Backend:** NestJS + TypeScript + Prisma + Swagger → **Render / Koyeb** (Free Tier)
- **Database:** PostgreSQL → **Neon Postgres** (Free Tier)
- **Authentication:** **Clerk** (Free Tier, 10.000 MAU) + RBAC di Neon Postgres

## Menjalankan Secara Lokal

1. Salin `.env.example` menjadi `.env` di root dan `apps/frontend/.env`.
2. Isi `DATABASE_URL`, `DIRECT_URL` (dari Neon), `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`, dan `VITE_CLERK_PUBLISHABLE_KEY`.
3. Install dependencies & generate Prisma Client:
   ```bash
   npm install
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
4. Jalankan backend & frontend:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:3000/api/v1`
   - Swagger Docs: `http://localhost:3000/api/docs`

## Panduan Deploy Gratis

1. **Neon Postgres:** Buat project di https://neon.tech, salin Pooled `DATABASE_URL` dan Direct `DIRECT_URL`.
2. **Clerk:** Buat aplikasi di https://clerk.com, salin `Publishable Key` dan `Secret Key`.
3. **Backend (Render Free Tier):** Push repo ke GitHub, hubungkan ke Render menggunakan `render.yaml`, isi Environment Variables, lalu jalankan `npm run prisma:deploy && npm run prisma:seed`.
4. **Frontend (Cloudflare Pages):**
   - Build command: `npm install && npm run build:shared && npm run build:frontend`
   - Build output directory: `apps/frontend/dist`
   - Env vars: `VITE_CLERK_PUBLISHABLE_KEY` & `VITE_API_BASE_URL` (URL Render + `/api/v1`).
