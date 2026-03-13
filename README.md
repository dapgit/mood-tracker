# Mood Tracker

A modern, beautifully designed web application for tracking your daily moods. Built with React, Vite, Tailwind CSS (v3.4), and Supabase.

![Mood Tracker Screenshot](app_v5176_initial_view.jpg) *Placeholder for an actual screenshot*

## Features

- **Quick Logging**: Instantly record your mood as "Happy" or "Sad" with playful, interactive buttons.
- **Premium Aesthetics**: Features a sleek dark theme, glassmorphism cards, and colorful gradients for a seamless user experience.
- **Real-time History**: View a historically accurate list of your recent moods with human-readable timestamps.
- **Cloud Database**: All logs are securely stored in a Supabase PostgreSQL database.
- **Fully Dockerized**: Easy to deploy anywhere with the included multi-stage Docker configuration.

## Technologies Used

- **Frontend**: React 19, Vite, Tailwind CSS, Lucide React (Icons)
- **Backend/DB**: Supabase (PostgreSQL)
- **Deployment**: Docker, Nginx

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/) (Optional: for containerized deployment)

## Getting Started (Local Development)

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd mood-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Database Configuration:**
   The app connects to a Supabase project via `src/supabaseClient.js`. Ensure the URL and public anon key are valid.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` (or another available port).

## Docker Deployment

You can easily run this application in an isolated Docker container using Nginx to serve the static files.

1. **Build the Docker image:**
   ```bash
   docker build -t mood-tracker .
   ```

2. **Run the container:**
   ```bash
   docker run -d -p 8080:80 mood-tracker
   ```
   The application will be accessible at `http://localhost:8080`.

3. **Pulling from DockerHub:**
   Alternatively, you can pull the pre-built image directly:
   ```bash
   docker pull dapsdn1/mood-tracker:latest
   docker run -p 8080:80 dapsdn1/mood-tracker:latest
   ```

## Contributing
Contributions, issues, and feature requests are welcome!

## License
MIT License
