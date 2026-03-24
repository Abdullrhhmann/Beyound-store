# Vercel Deployment Guide

This repository is deployed as **two Vercel projects**:

1. `beyound-store-client` (frontend)
2. `beyound-store-api` (backend)

## 1) Backend Project (`server`)

Create a new Vercel project from this same Git repository with:

- **Root Directory**: `server`
- **Framework Preset**: `Other`

This project uses `server/vercel.json` and `server/api/index.js` to run Express as a Vercel Function.

### Backend Environment Variables

Add these in Vercel Project Settings for the backend project:

- `NODE_ENV=production`
- `MONGODB_URI=<your mongodb uri>`
- `JWT_SECRET=<strong random secret>`
- `CLIENT_URL=https://<your-frontend-domain>`
- `OPENROUTER_API_KEY=<your key>`
- `OPENROUTER_API_URL=https://openrouter.ai/api/v1/chat/completions`
- `STRIPE_SECRET_KEY=<optional>`
- `STRIPE_PUBLISHABLE_KEY=<optional>`
- `SMTP_HOST=<optional>`
- `SMTP_PORT=<optional>`
- `SMTP_USER=<optional>`
- `SMTP_PASS=<optional>`
- `MAILER_USER=<optional>`
- `MAILER_PASS=<optional>`

Then deploy and confirm:

- `https://<your-backend-domain>/api/health`

## 2) Frontend Project (`client`)

Create another Vercel project from the same repository with:

- **Root Directory**: `client`
- **Framework Preset**: `Create React App`

### Frontend Environment Variables

Add:

- `REACT_APP_API_URL=https://<your-backend-domain>/api`

Deploy and open the frontend domain.

## 3) Final Wiring

After both projects are deployed:

1. Put the exact frontend production URL into backend `CLIENT_URL`.
2. Redeploy backend.
3. Validate:
   - Frontend loads
   - Products are fetched from backend
   - Checkout/Admin API requests succeed

## Notes

- Do not commit `.env` files with real secrets.
- Vercel environment variable changes require a new deployment to apply.

## Troubleshooting

### CORS error: `No 'Access-Control-Allow-Origin' header`

1. In backend Vercel env vars, set:
   - `CLIENT_URL=https://<your-frontend-domain>`
2. If you have multiple frontend domains, comma-separate them:
   - `CLIENT_URL=https://site-a.vercel.app,https://site-b.vercel.app`
3. Redeploy backend after updating env vars.

### React `locatorjs` warnings in production

Messages like `Unsupported React renderer ... production is found` are from locator/devtool scripts, not from your API code.
