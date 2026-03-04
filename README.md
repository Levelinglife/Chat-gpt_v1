# MealDecider (MVP prototype)

A minimal Expo React Native app that answers one question in one tap:

**“What should we cook?”**

## Product goals implemented

- Ultra-simple UX: pick meal type → see top 3 ideas.
- Family-aware personalization (diet + dislikes).
- Refresh for more options.
- Ingredient mode.
- Basic voting and meal history/calendar view.
- Lightweight architecture that can scale into API + DB later.

## Current screens

1. **Home**: breakfast / lunch / dinner / snacks.
2. **Suggestions**: top 3 personalized meals, refresh, save, vote.
3. **Family Setup**: add members with diet + dislikes.
4. **Ingredient Mode**: input available ingredients.
5. **Calendar**: see recent saved meals.

## Architecture (MVP now, scalable later)

- `App.js`: state and flow orchestration.
- `src/screens/*`: isolated UI screens.
- `src/components/MealCard.js`: reusable card component.
- `src/data/meals.js`: meal dataset stub (replace with API/DB).
- `src/lib/recommender.js`: scoring engine (pure function).

### Suggested production architecture

Mobile App (Expo)
→ Backend API (`/suggest-meals`, `/save-meal`, `/meal-history`, `/family-member`)
→ PostgreSQL / Firebase data layer
→ Recommendation service with caching and indexes (`meal_type`, `diet_type`, `cook_time`)

## Recommendation scoring

Implemented factors:

- Fits family diets: **+5**
- Preferred cuisine: **+2**
- Contains disliked ingredient: **-5**
- Cooked recently: **-4**
- Quick meal (≤ 20 min): **+1**
- Ingredient overlap: **+1 per matching ingredient**

Returns top 3 meals for selected meal type.

## Run locally

```bash
npm install
npm run start
```

### Quick logic check

```bash
npm run check:recommender
```

## Notes

- Dataset currently includes a starter list for development.
- You can scale to 2000–3000 meals by replacing `src/data/meals.js` with backend-backed fetching.
