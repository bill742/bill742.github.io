import type { portfolioItemType } from "@/types/types";

export const portfolioData: portfolioItemType[] = [
  {
    caseStudySlug: "nextstarter",
    content:
      "An open-source Next.js 16 boilerplate to ship production-ready projects fast with TypeScript, Tailwind CSS v4, accessibility, testing, and developer tooling pre-configured. Also extends to a pro version with Clerk authentication, Prisma and PostgreSQL, Stripe subscriptions with webhook sync, Resend email, an admin dashboard and Sentry error tracking.",
    demoLink: "https://www.nextstarter.app/",
    description: "A boilerplate for quickly starting Next.js projects",
    githubLink: "nextstarter-lite",
    id: "1",
    image: "nextstarter.png",
    techStack:
      "Next.js + TypeScript + Tailwind CSS + shadcn/ui + Playwright + Prisma + Stripe + GitHub Actions + Claude Code",
    title: "NextStarter",
  },
  {
    content:
      "An application for discovering and exploring movies and TV shows. Users can browse and search for trending films and TV shows and filter by their region. They can also create their own accounts to create watchlists and track TV episodes.",
    demoLink: "https://cornervideo.app/",
    description: "Your neighbourhood video store, minus the late fees.",
    githubLink: "CornerVideo",
    id: "2",
    image: "corner-video.png",
    techStack:
      "Next.js + TypeScript + Tailwind CSS + Radix UI + Supabase + PostgreSQL +  Turborepo + Expo + TMDB API",
    title: "Corner Video",
  },
  // {
  //   content:
  //     "Github Finder is an app that utilizes the GitHub API to search for GitHub users by username and view information about them and their public repositories.",
  //   demoLink: "https://github-finder-beta-neon.vercel.app/",
  //   description: "GitHub user search and repository viewer",
  //   githubLink: "github-finder",
  //   id: "3",
  //   image: "github-finder.png",
  //   techStack:
  //     "React 18 + TypeScript + Vite + React Router v7 + TanStack Query v5 + Tailwind CSS v4 + shadcn/ui",
  //   title: "GitHub Finder",
  // },
  // {
  //   content:
  //     "A weather app built with React, TypeScript, and Vite. The app displays current conditions and 7 day forecasts for your location automatically, or for any city you search.",
  //   demoLink: "https://weather-app-lake-phi-87.vercel.app/",
  //   description: "Search cities around the world for weather conditions",
  //   githubLink: "weather-app",
  //   id: "4",
  //   image: "city-weather.png",
  //   techStack:
  //     "React 19 + TypeScript + Vite + Tailwind CSS + OpenWeatherMap API",
  //   title: "City Weather",
  // },
];
