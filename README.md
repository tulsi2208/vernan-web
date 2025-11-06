# Vernan - Where Stories Find Their Voice and Form

A single-page web application showcasing Vernan's creative services including film production, branding, and art curation.

## Features

- **Hero Section**: Eye-catching landing section with navigation
- **About Team**: Showcase of team members
- **About Us**: Company statistics and information
- **Services**: Interactive service selection (Film Production, Branding, Art Curation)
- **Portfolio**: Image carousel showcasing projects
- **Contact Form**: Integrated contact form with API validation

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Styling**: Tailwind CSS with responsive design
- **API Integration**: Contact form integrated with backend API

## Getting Started

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Integration

The contact form is integrated with:
- **API Endpoint**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: POST
- **Required Fields**: Name, Email, Message
- **Validation**: Front-end validation for empty fields and email format

## Responsive Design

The application is fully responsive and tested on:
- 480p (Mobile View)
- 720p
- 1080p
- 2732x2048 (iPad)
- 1440x823 (MacBook)

## Project Structure

```
vernan-website/
├── app/                 # Next.js app directory
│   ├── page.jsx        # Main homepage
│   ├── layout.js       # Root layout
│   └── globals.css     # Global styles
├── components/          # React components
│   ├── vernan-hero.jsx      # Hero section
│   ├── vernan-header.jsx   # Navigation header
│   ├── about-team.jsx      # Team section
│   ├── about-us.jsx        # About section
│   ├── services.jsx        # Services section
│   ├── portfolio.jsx       # Portfolio carousel
│   ├── contact-section.jsx # Contact section
│   ├── contact-form.jsx    # Contact form with API
│   └── ui/             # UI components (Button, Input)
└── public/            # Static assets
```

## License

This project is licensed under the MIT License.
# vernan-web
