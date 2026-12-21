# Ismail Siddiquee | CSE Student Portfolio

A responsive single-page portfolio website showcasing my education, skills, projects, and contact information.

[![Live Portfolio](https://img.shields.io/badge/Live_Site-View_Portfolio-0A66C2?style=for-the-badge)](https://ih6297191-sudo.github.io/portfolio/)

## Features

Responsive single-page layout with Home, About, Education, Skills, Projects, and Contact sections. Includes a dark/light theme toggle, mobile navigation, active-section navigation, scroll-reveal effects, and a back-to-top button. The contact form uses Formspree.

The site also includes a Gemini-powered portfolio assistant. Its serverless API endpoint is in the api directory and requires a deployed backend.

## Tech Stack

Frontend: HTML5, CSS3, and vanilla JavaScript. Icons use Font Awesome, and the page uses the Poppins font from Google Fonts. The optional assistant uses a Node.js serverless function and the Google Gemini API.

## Run Locally

No build step or package installation is required. Clone the repository and open index.html in a browser, or use the Live Server extension in VS Code.

The static portfolio works on GitHub Pages and Live Server. The AI assistant calls the /api/chat endpoint, which static hosting does not provide, so chat requires a serverless deployment.

## Enable the AI Assistant

Deploy the repository to Vercel to run the /api/chat serverless function. Configure GEMINI_API_KEY in the Vercel project environment variables. GEMINI_MODEL is optional and defaults to gemini-2.5-flash. Redeploy after setting environment variables.

Never commit a real API key. The .env.example file contains a placeholder for local configuration.

## Deployment

GitHub Pages is deployed automatically from the main branch by the workflow in .github/workflows/static.yml. This workflow publishes the static site; it does not deploy the AI assistant API.
