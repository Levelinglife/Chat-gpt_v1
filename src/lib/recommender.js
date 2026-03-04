const SCORE = {
  dietMatch: 5,
  preferredCuisine: 2,
  dislikedIngredient: -5,
  cookedRecently: -4,
  quickMeal: 1
};

const RECENT_DAYS_DEFAULT = 4;

const matchesFamilyDiet = (mealDiet, members) => {
  if (!members?.length) return true;

  return members.every((member) => {
    if (member.diet === 'veg') return mealDiet === 'veg';
    if (member.diet === 'non-veg') return mealDiet === 'non-veg' || mealDiet === 'egg';
    if (member.diet === 'egg') return mealDiet === 'egg' || mealDiet === 'veg';
    return true;
  });
};

const hasDislikedIngredient = (mealIngredients, members) => {
  const disliked = members
    .flatMap((member) => member.dislikes || [])
    .map((item) => item.toLowerCase());

  return mealIngredients.some((ingredient) => disliked.includes(ingredient.toLowerCase()));
};

const wasCookedRecently = (mealId, mealHistory, recentDays) => {
  const msInDay = 1000 * 60 * 60 * 24;
  const now = new Date();

  return mealHistory.some((entry) => {
    if (entry.mealId !== mealId) return false;
    const days = (now - new Date(entry.date)) / msInDay;
    return days <= recentDays;
  });
};

export const suggestMeals = ({ meals, mealType, familyMembers, userPreferences, mealHistory = [], ingredients = [], recentDays = RECENT_DAYS_DEFAULT, refreshToken = 0 }) => {
  const filtered = meals.filter((meal) => meal.mealType === mealType);

  const scoredMeals = filtered
    .map((meal) => {
      let score = 0;

      if (matchesFamilyDiet(meal.dietType, familyMembers)) score += SCORE.dietMatch;
      if (meal.cuisine === userPreferences?.cuisinePreference) score += SCORE.preferredCuisine;
      if (hasDislikedIngredient(meal.ingredients, familyMembers)) score += SCORE.dislikedIngredient;
      if (wasCookedRecently(meal.id, mealHistory, recentDays)) score += SCORE.cookedRecently;
      if (meal.cookTime <= 20) score += SCORE.quickMeal;

      if (ingredients.length > 0) {
        const available = ingredients.map((item) => item.toLowerCase());
        const ingredientHits = meal.ingredients.filter((item) => available.includes(item.toLowerCase())).length;
        score += ingredientHits;
      }

      return { ...meal, score };
    })
    .sort((a, b) => (b.score - a.score) || (((a.id + refreshToken) % 7) - ((b.id + refreshToken) % 7)));

  return scoredMeals.slice(0, 3);
};
