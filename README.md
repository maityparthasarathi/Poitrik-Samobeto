# Potirik Somabeto Mess

A professional, modern, responsive static website for **Potirik Somabeto Mess** — a paying guest / mess accommodation in Belgharia, Kolkata.

## Tech Stack

- **React 19** (with functional components)
- **Vite** — Fast build tool
- **React Router** — Client-side routing
- **Tailwind CSS v4** — Utility-first styling

## Project Structure

```
mess/
├── public/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── FacilityIcon.jsx
│   ├── data/
│   │   └── messData.json   # All business data (JSON)
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Rooms.jsx
│   │   ├── Facilities.jsx
│   │   ├── Gallery.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## How to Run Locally

### Prerequisites

- Node.js 18+ and npm installed

### Steps

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The static build will be in the `dist/` folder, ready to deploy to any static host (Vercel, Netlify, GitHub Pages, etc.).

### Preview Production Build

```bash
npm run preview
```

## Pages

| Route    | Page     | Description                          |
|----------|----------|--------------------------------------|
| `/`      | Home     | Hero, intro, feature highlights      |
| `/about` | About    | Mess intro, team, vision & mission   |
| `/rooms` | Rooms    | Single, Double, Triple room cards    |
| `/facilities` | Facilities | Grid of amenities with icons     |
| `/gallery`   | Gallery  | Image placeholders                 |
| `/contact`   | Contact  | Address, phone, map, contact form  |

## Customization

- **Business data**: Edit `src/data/messData.json` for address, prices, facilities, etc.
- **Gallery images**: Replace placeholders in `Gallery.jsx` with real image paths.
- **Google Maps**: Update the iframe `src` in `Contact.jsx` with your exact location embed URL.

## Notes

- Informational site only — no backend, database, authentication, or payment gateway.
- Contact form is UI-only; it shows an alert on submit and does not send data anywhere.
- Social media links in the footer are placeholders (href="#").
- Phone number in data is a placeholder (XXXXX XXXXX).
