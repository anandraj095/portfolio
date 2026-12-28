# Anand Raj — Portfolio

React + Vite single-page portfolio. All content is in `src/data.js`; styles in `src/index.css`.
The public resume download is `public/Anand_Raj_Resume.pdf` (no DOB, home address or guide emails).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

## Deploy (GitHub + Vercel, free)

1. **Create an empty repo on GitHub** — https://github.com/new
   Name: `portfolio` · Public · do NOT add a README/.gitignore/license.
2. **Push this folder** (from this directory):
   ```bash
   git remote add origin https://github.com/anandraj095/portfolio.git
   git branch -M main
   git push -u origin main
   ```
   When asked for a password, use a GitHub Personal Access Token
   (GitHub → Settings → Developer settings → Personal access tokens → Fine-grained,
   give it "Contents: Read and write" on this repo).
3. **Import into Vercel** — https://vercel.com/new → "Continue with GitHub" →
   pick `anandraj095/portfolio` → Framework preset auto-detects **Vite**
   (build `npm run build`, output `dist`) → **Deploy**.
4. Live in ~1 minute at `https://<project-name>.vercel.app`.
   Rename via Project → Settings → General → Project Name (e.g. `anandraj` → `anandraj.vercel.app`).
5. Every `git push` to `main` redeploys automatically.

### Contact form (optional)
Without a key the form opens the visitor's email app. To receive messages directly:
1. Get a free access key at https://web3forms.com (enter your email).
2. Vercel → Project → Settings → Environment Variables → add
   `VITE_WEB3FORMS_KEY` = your key → Redeploy.
   (Locally: copy `.env.example` to `.env` and fill it in.)

### Custom domain (optional)
Buy e.g. `anandraj.dev`, then Vercel → Project → Settings → Domains → Add,
and create the DNS records Vercel shows at your registrar.

### Alternative: Netlify
https://app.netlify.com/start → import the same GitHub repo → build `npm run build`, publish `dist`.
