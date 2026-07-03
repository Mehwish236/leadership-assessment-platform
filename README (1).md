# 🌟 MM IQ — AI-Powered Leadership Development Platform

A leadership assessment landing page and interactive quiz that identifies a
user's leadership style using AI-generated analysis, then delivers a
personalised profile with strengths, growth areas, and an actionable tip.

## Features

- **Marketing landing page** — hero, "Your Needs," "Our Solution," "Why Us,"
  and "Insights" sections explaining the product
- **Interactive assessment modal** — a 10-question scenario-based quiz with
  a progress bar
- **AI-generated results** — answers are analysed to produce a personalised
  leadership profile across three dimensions: **Vision, Empathy, and
  Decisiveness**
- **4 leadership style outcomes** — Decisive Commander, Empathetic Coach,
  Delegative Mentor, and Visionary Leader, each with strengths and a growth
  area
- **Lead capture forms** — an "Apply Now" report request form and a
  newsletter registration form
- **Responsive navigation** — sticky navbar with a mobile hamburger menu
- **Contact section** — phone, email, and LinkedIn contact cards

## Tech stack

| Layer      | Tech |
|------------|------|
| Structure  | HTML5 |
| Styling    | CSS3 (`style.css`) |
| Behavior   | JavaScript (`app.js`) — quiz flow, progress tracking, form handling |
| AI         | Generative AI (ChatGPT API) integration for dynamic assessment feedback |

## Project structure

```
mm-iq-leadership-platform/
├── index.html      # Landing page + assessment modal markup
├── style.css        # Styling
├── app.js            # Quiz logic, AI-driven scoring, form handlers
└── README.md
```

## Running it locally

Since this is a static frontend project, no build step is required:

1. Download/clone the repository
2. Open `index.html` directly in your browser, **or** serve it locally for
   the best experience, e.g. with VS Code's Live Server extension
3. Click **"Take Free Assessment"** to try the quiz flow

> If the AI scoring is powered by an external API, add your API key/config
> as described in `app.js` before the assessment step will return live
> results.

## Pages / sections

| Section       | Purpose |
|---------------|---------|
| Hero          | Value proposition + quick stats + "Take Free Assessment" CTA |
| Your Needs    | Common leadership pain points |
| Our Solution  | 3-step process (take assessment → AI analysis → personal profile) |
| Why Us        | Differentiators (real AI scoring, speed, privacy, multi-dimensional results) |
| Insights      | The 4 leadership styles explained |
| Apply Now     | Lead capture form for a full PDF report |
| Register      | Newsletter signup |
| Contact       | Phone, email, LinkedIn |

## Notes

- Built as a demonstration of frontend development, UI/UX design, and
  generative AI integration in an HR/organisational context.
- Built by Mehwish Mazari.

## Possible next steps

- Connect the "Apply Now" and "Register" forms to a real backend/database
- Add a results-sharing feature (e.g. downloadable PDF or shareable image)
- Add form validation and error states
