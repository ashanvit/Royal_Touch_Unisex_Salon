# Royal Touch Unisex Salon – React site

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in /dist

Flow: `/` → `/select` → `/services/male/1..7` or `/services/female/1..4`
Gender pages come first, then the 4 COMMON pages (PDF 3-6); edit all prices/pages in `src/data.js`.
Set your Instagram / WhatsApp links in `src/data.js` (SOCIAL).
For static hosting, configure an SPA fallback to index.html (or swap BrowserRouter for HashRouter in `main.jsx`).
