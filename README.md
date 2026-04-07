# ChefReel

> Faceless AI video generator for personal chefs and private cooking instructors.
> Upload a recipe → get faceless TikTok/Reels/Shorts cooking video with trending hooks, step overlays, music, and auto-posting.

## What

**ChefReel** solves a single problem: private chefs and cooking instructors want to build a TikTok/Instagram following with recipe content, but don't want to appear on camera. They have great recipes — they just need a way to turn those recipes into engaging faceless short-form videos at scale.

## Micro-Niche

Personal chefs, private cooking instructors, recipe bloggers, and food brand accounts who prefer faceless content. Not restaurants (ReviewClip handles that). Not food bloggers showing their face (already served by Canva/other tools). Specifically chefs who want privacy + social growth without a video team.

## Trends Captured

- `faceless-cooking-tiktok` — Food & Cooking is a top-7 TikTok category year-round
- `recipe-content-tiktok` — Recipe "reveal" and tutorial format consistently viral
- `private-chef-social` — Underserved creator vertical, no dedicated AI tool
- `cooking-reels` — Cross-platform recipe content demand
- `faceless-content` — Authenticity > polish; faceless wins for privacy-conscious creators

## Tech Stack

- **Backend:** NestJS + MongoDB + GraphQL (Apollo)
- **Frontend:** Next.js 14 + Material UI (dark theme) + Apollo Client
- **Video:** FFmpeg + fluent-ffmpeg
- **AI:** OpenAI GPT-4o-mini (hook generation) + TTS-1 (voiceover)
- **Storage:** Cloudinary or S3/R2
- **Social:** TikTok Creator API, Instagram Graph API, YouTube Data API

## Revenue Model

- **Free:** 3 videos/month
- **Chef ($29/mo):** 25 videos/month, TikTok + Instagram only
- **Pro ($79/mo):** Unlimited videos, all platforms, priority generation

## Module Structure

```
backend/src/
├── modules/
│   ├── accounts/    # Chef accounts, profile, social handles
│   ├── recipes/     # Recipe CRUD, ingredients, steps, cuisine tags
│   ├── videos/      # Video generation, status tracking, style presets
│   └── social/      # TikTok, Instagram, YouTube posting
└── common/services/
    ├── video-generator.service.ts   # FFmpeg pipeline
    └── tts.service.ts               # ElevenLabs / OpenAI TTS
```

## Getting Started

```bash
cd backend
cp .env.example .env  # set MONGODB_URI
npm install
npm run start:dev
# GraphQL playground: http://localhost:3000/graphql
```

## GraphQL Example

```graphql
mutation {
  createRecipe(input: {
    title: "Secret Garlic Pasta"
    ingredients: ["1 lb pasta", "8 cloves garlic", "1/2 cup olive oil", "red pepper flakes", "parmesan"]
    instructions: ["Slice garlic thin", "Bloom olive oil with garlic", "Cook pasta", "Combine and serve"]
    cuisine: "Italian"
    accountId: "your-account-id"
  }) { _id title }
}

mutation {
  createVideo(input: {
    title: "Secret Garlic Pasta"
    style: CLASSIC
    accountId: "your-account-id"
  }) { _id status }
}

mutation {
  generateVideo(_id: "video-id") {
    _id status videoUrl hashtags
  }
}
```
