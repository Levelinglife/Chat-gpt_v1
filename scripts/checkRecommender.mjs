import { MEALS } from '../src/data/meals.js';
import { suggestMeals } from '../src/lib/recommender.js';

const picks = suggestMeals({
  meals: MEALS,
  mealType: 'dinner',
  familyMembers: [
    { name: 'A', diet: 'veg', dislikes: ['mushroom'] },
    { name: 'B', diet: 'veg', dislikes: [] }
  ],
  userPreferences: { cuisinePreference: 'indian' },
  mealHistory: [{ mealId: 7, date: new Date().toISOString() }],
  ingredients: ['rice', 'onion']
});

if (picks.length !== 3) {
  throw new Error(`Expected 3 meals, got ${picks.length}`);
}

console.log('Top picks:', picks.map((m) => `${m.name}(${m.score})`).join(', '));
