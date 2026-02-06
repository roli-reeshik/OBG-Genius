# OBG Genius - Quiz Application

A modern, high-quality quiz application built with Next.js 14+, TypeScript, Tailwind CSS, and Shadcn/UI.

## Features

- 🎯 **Quiz Management**: Admin panel for uploading and managing questions
- 👥 **User Authentication**: Role-based access (Admin/Student)
- ⏱️ **Timer**: 45-minute countdown timer with auto-submit
- 📊 **Results Dashboard**: Detailed score reports with performance summaries
- 🎨 **Modern UI**: Glassmorphism design with dark/light mode
- 📱 **Responsive**: Mobile-friendly design
- 🔒 **Secure**: Session-based authentication

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Icons**: Lucide React
- **Animations**: CSS Animations (optimized for performance)
- **Storage**: LocalStorage (client-side)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Test_BS
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Default Admin Credentials

- **Email**: `admin@quzz.local`
- **Password**: `QuzCon0602#`

## Quiz Availability

- **Start Date**: February 9, 2026
- **Time Limit**: 45 minutes
- **Concurrent Users**: Supports 60+ simultaneous users

## Project Structure

```
├── app/
│   ├── admin/          # Admin panel
│   ├── dashboard/      # Student dashboard
│   ├── quiz/           # Quiz interface
│   ├── results/        # Results pages
│   ├── login/          # Login page
│   ├── signup/         # Registration page
│   └── api/            # API routes
├── components/         # React components
├── lib/                # Utilities and configs
├── public/             # Static assets
└── scripts/            # Utility scripts
```

## Deployment to Vercel

See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Your app will be live in minutes!

## Environment Setup

No environment variables required. All data is stored in browser localStorage.

## Building for Production

```bash
npm run build
npm start
```

## License

Private - All rights reserved

## Support

For issues or questions, please contact the development team.
