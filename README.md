# TTMM-Split!

Calculate and split expenses with friends easily. TTMM-Split! is a modern, responsive web application designed for group expense tracking and settlement, featuring built-in integrations for quick UPI payouts.

## Features

- **Friend Management**: Add friends easily, along with their optional UPI IDs for seamless payments.
- **Group Tracking**: Create groups (e.g., Roommates, Trips) to easily split expenses among specific subsets of friends.
- **Expense Logging**: Add expenses paid by anyone and split them among selected subsets of friends.
- **Smart Settlements**: Automatically calculates optimized, simplified balances to minimize the number of overall transactions needed between friends.
- **One-Click Reminders & Payments**: Remind and settle up quickly! Support includes:
  - Copy to clipboard templates
  - Auto-generated WhatsApp message links
  - Deep-linked GPay, PhonePe, and general UPI payment links directly to the payee's app

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000` (or whichever port Vite allocates).

## Deployment

This app is designed to be easily exported or deployed to platforms like Google Cloud Run, Vercel, Netlify, or GitHub Pages. When ready to build for production:

```bash
npm run build
```
This generates the optimized static files in the `/dist` directory.
