# Esportify

Esportify is a personal project designed to help people discover free public outdoor sports facilities in Barcelona.

The application allows visitors to explore sports facilities, search and filter them by sport or neighborhood, and view their locations.

## Features

- Browse free public sports facilities in Barcelona.
- Search facilities by name.
- Filter by sport and neighborhood.
- Load more results progressively.
- Sort facilities by distance when location access is enabled.
- View detailed information about each facility.
- View facility locations using Google Maps, loaded on demand after consent.
- Cookie consent management.
- Administrative dashboard to manage facilities, sports, neighborhoods, and images.

## Sports

- Table tennis
- Calisthenics
- Petanque

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase (Database, Authentication and Storage)
- Google Maps

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project

### Installation

Clone the repository:

```bash
git clone https://github.com/gregoridelrio/esportify.git
cd esportify
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Never commit your `.env.local` file or expose private credentials.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

## Project Status

Esportify is a personal portfolio and learning project. Its first version focuses on discovering and viewing free public outdoor sports facilities in Barcelona.

## License

This project is currently not distributed under an open-source license.
