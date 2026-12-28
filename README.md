# Sribhumi Rental Pilot

Local rental platform demo for Sribhumi/Karimganj, Assam.

## Setup

1. Clone the repository (when pushed to GitHub)
2. Install root dependencies:
   ```bash
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```
4. Install backend dependencies:
   ```bash
   cd ../backend
   npm install
   ```
5. Run the project:
   ```bash
   cd ..
   npm run dev
   ```

## Access

- Frontend: http://localhost:3000
- Backend API: http://localhost:5001

## Project Structure

- `frontend/` - Next.js app (catalog, item details, shop onboarding)
- `backend/` - Express API with JSON storage
- `data/` - Demo data files

## Tech Stack

- Frontend: Next.js + TypeScript + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Storage: JSON files (Phase 1 only)

## Screens

1. **Home/Catalog** - Browse rental items with filters
2. **Item Detail** - View item details, check availability via WhatsApp
3. **Shop Onboarding** - For shops to join the trial

## Color Palette

- Background: Cream `#FAF7F2`
- Primary Text: Deep Navy `#14213D`
- Accent/Buttons: Terracotta `#C85A32`

## Phase 1 Notes

This is a Phase 1 demo for field validation. The backend uses JSON file storage for simplicity. If validation passes, we will migrate to PostgreSQL and add authentication, payment integration, and a shop dashboard with analytics.

## WhatsApp Configuration

Replace `91XXXXXXXXXX` with your actual WhatsApp number in:
- `frontend/components/WhatsAppButton.tsx`
- `frontend/app/page.tsx`
- `frontend/app/item/[id]/page.tsx`
- `frontend/app/list-your-shop/page.tsx`
