# ESPOIR – Medical Compression & Recovery Garments (frontend)

    npm install
    npm run dev       # http://localhost:5173
    npm run build

## GitHub Pages par publish karna (testing)
1. GitHub par naya repository banao (e.g. `espoir`), is poore folder ko usme upload/push karo (branch: `main`).
2. Repo me **Settings → Pages → Build and deployment → Source: GitHub Actions** select karo.
3. Push hote hi **Actions** tab me "Deploy to GitHub Pages" chalega. 1–2 minute baad link milega:
   `https://<username>.github.io/<repo>/`
Site `HashRouter` use karti hai, isliye refresh/links par 404 nahi aata.

## Edit karna
- Products: `src/data/products.ts` (photos: `images: ['./products/x.jpg']`, files `public/products/` me)
- Phone / email / address / WhatsApp: `src/data/site.ts`
- Colors: `tailwind.config.js`

Demo mode: login real nahi hai aur orders sirf isi browser me save hote hain. Payment gateway included nahi hai.
Backend jodna ho to `VITE_API_URL` set karo aur `src/services/auth.ts` / `orders.ts` me endpoints lagao.
