# Makeshift Garage \u2014 Deployment Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn installed

## Quick Start

1. **Install dependencies:**
   `ash
   cd makeshift-garage
   npm install
   `

2. **Run development server:**
   `ash
   npm run dev
   `
   Open http://localhost:3000

3. **Build for production:**
   `ash
   npm run build
   `

4. **Start production server:**
   `ash
   npm run start
   `

## Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to vercel.com and import your repository
3. Vercel auto-detects Next.js \u2014 no configuration needed
4. Click Deploy

## Deploy to Netlify

1. Push code to GitHub
2. Go to netlify.com and import your repository
3. Build command: 
pm run build
4. Publish directory: .next

## Environment Variables

Create a .env.local file:

`
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
`

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test booking form submission
- [ ] Check phone number links (tel:)
- [ ] Verify mobile responsiveness
- [ ] Submit sitemap to Google Search Console
- [ ] Add Google Analytics (optional)
- [ ] Test Core Web Vitals at web.dev/measure

## Project Structure

`
makeshift-garage/
\u251c\u2500\u2500 src/app/          # Next.js App Router pages
\u251c\u2500\u2500 src/components/    # React components
\u251c\u2500\u2500 src/lib/          # Utilities and schema
\u251c\u2500\u2500 public/           # Static assets
\u251c\u2500\u2500 tailwind.config.ts
\u251c\u2500\u2500 next.config.js
\u2514\u2500\u2500 package.json
`

## Customization

- Edit business info in src/lib/constants.ts
- Update colors in 	ailwind.config.ts
- Replace images in public/images/
- Modify content in individual page files

## Support

For issues or questions, contact: makeshiftauto@gmail.com
