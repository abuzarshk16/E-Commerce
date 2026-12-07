# Run the E-Commerce Project

## Requirements

- Node.js 20.9 or newer and npm
- MongoDB running locally or a MongoDB connection string

Redis is optional for local, single-process development. Leave `REDIS_URL` blank to use in-memory rate limiting. Production and multi-instance deployments should configure a shared Redis service.

## Configure the backend

In PowerShell from the repository root:

```powershell
if (-not (Test-Path .\e-commerce-back\config\.env)) {
    Copy-Item .\e-commerce-back\config\.env.example .\e-commerce-back\config\.env
}
```

Edit `e-commerce-back\config\.env` and set at least:

```dotenv
PORT=3007
BASE_URL=http://localhost:3007
MONGODB_URI=mongodb://localhost:27017/e-commerce
SIGNATURE_USER=replace-with-a-long-random-secret
SIGNATURE_ADMIN=replace-with-a-different-long-random-secret
SIGNATURE_SUPER_ADMIN=replace-with-another-long-random-secret
VERIFY_SIGNATURE_MY=replace-with-another-long-random-secret
SESSION_SECRET=replace-with-a-long-random-secret
```

Keep `.env` files private. Google OAuth, email, Cloudinary and payment credentials are only needed for their related features.

## Install and start

Open three terminals from the repository root.

**Terminal 1 — API**

```powershell
Set-Location .\e-commerce-back
npm install
npm run dev
```

The API runs at `http://localhost:3007`.

**Terminal 2 — Admin dashboard**

```powershell
Set-Location .\e-commerce-Dash
npm install
npm run dev
```

Open the URL printed by Vite (default: `http://localhost:8000`).

**Terminal 3 — Storefront**

```powershell
Set-Location .\e-commerce-Next
npm install
npm run dev
```

Open `http://localhost:3000`.

## Local admin account

With MongoDB running and the backend environment configured, run this once:

```powershell
Set-Location .\e-commerce-back
npm run seed:local
```

Set `LOCAL_SEED_SUPERADMIN_PASSWORD`, `LOCAL_SEED_ADMIN_PASSWORD`, and `LOCAL_SEED_CUSTOMER_PASSWORD` in `config\.env` before running the seeder. It creates local accounts and prints their email addresses. Never run this script in a deployed environment.
