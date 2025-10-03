# Align Primary Care Website

A modern, responsive healthcare website built for Align Primary Care, serving the DFW Metroplex with comprehensive primary care services.

## Features

- **Responsive Design**: Optimized for all devices and screen sizes
- **Modern UI**: Built with shadcn/ui components for a professional appearance
- **SEO Optimized**: Structured for search engine visibility
- **Performance Focused**: Fast loading times and smooth user experience
- **Accessible**: WCAG compliant design for all users

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **Routing**: React Router for single-page application navigation
- **Icons**: Lucide React icon library

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd align-primary-care-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:8080](http://localhost:8080) to view it in the browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── ...             # Custom components
├── pages/              # Page components
├── assets/             # Images and static assets
├── lib/                # Utility functions
└── hooks/              # Custom React hooks
```

## Deployment

To deploy the application:

1. Build the project:
```bash
npm run build
```

2. The `dist` folder contains the built application ready for deployment
3. Deploy to any static hosting service (Netlify, Vercel, AWS S3, etc.)

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is proprietary to Align Primary Care.