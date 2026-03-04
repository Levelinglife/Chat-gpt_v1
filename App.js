import { useMemo, useState } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import SuggestionScreen from './src/screens/SuggestionScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import FamilySetupScreen from './src/screens/FamilySetupScreen';
import IngredientScreen from './src/screens/IngredientScreen';
import { MEALS } from './src/data/meals';
import { suggestMeals } from './src/lib/recommender';

const DEFAULT_MEMBERS = [
  { id: 1, name: 'Rahul', diet: 'veg', dislikes: ['mushroom'] },
  { id: 2, name: 'Priya', diet: 'non-veg', dislikes: [] }
];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selectedMealType, setSelectedMealType] = useState('dinner');
  const [familyMembers, setFamilyMembers] = useState(DEFAULT_MEMBERS);
  const [history, setHistory] = useState([]);
  const [votes, setVotes] = useState({});
  const [ingredientInput, setIngredientInput] = useState('');
  const [activeIngredients, setActiveIngredients] = useState([]);
  const [draftMember, setDraftMember] = useState({ name: '', diet: '', dislikes: '' });
  const [refreshToken, setRefreshToken] = useState(0);

  const suggestions = useMemo(() => {
    return suggestMeals({
      meals: MEALS,
      mealType: selectedMealType,
      familyMembers,
      userPreferences: { cuisinePreference: 'indian' },
      mealHistory: history,
      ingredients: activeIngredients,
      refreshToken
    });
  }, [selectedMealType, familyMembers, history, activeIngredients, refreshToken]);

  const refreshSuggestions = () => {
    setRefreshToken((prev) => prev + 1);
    setVotes({});
  };

  const saveMeals = () => {
    const saved = suggestions.map((meal) => ({
      mealId: meal.id,
      mealName: meal.name,
      date: new Date().toISOString()
    }));

    setHistory((prev) => [...saved, ...prev].slice(0, 20));
    setScreen('calendar');
  };

  const handleVote = (mealId) => {
    setVotes((prev) => ({ ...prev, [mealId]: (prev[mealId] || 0) + 1 }));
  };

  const handleAddMember = () => {
    if (!draftMember.name || !draftMember.diet) return;

    setFamilyMembers((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: draftMember.name,
        diet: draftMember.diet.trim().toLowerCase(),
        dislikes: draftMember.dislikes
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      }
    ]);

    setDraftMember({ name: '', diet: '', dislikes: '' });
  };

  const applyIngredients = () => {
    const parsed = ingredientInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    setActiveIngredients(parsed);
    setScreen('home');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ExpoStatusBar style="dark" />

      {screen === 'home' && (
        <HomeScreen
          onSelectMealType={(mealType) => {
            setSelectedMealType(mealType);
            setScreen('suggestions');
          }}
          onOpenCalendar={() => setScreen('calendar')}
          onOpenFamily={() => setScreen('family')}
        />
      )}

      {screen === 'suggestions' && (
        <SuggestionScreen
          mealType={selectedMealType}
          suggestions={suggestions}
          onRefresh={refreshSuggestions}
          onSaveMeals={saveMeals}
          onVote={handleVote}
          votes={votes}
          onBack={() => setScreen('ingredients')}
        />
      )}

      {screen === 'calendar' && <CalendarScreen history={history} onBack={() => setScreen('home')} />}

      {screen === 'family' && (
        <FamilySetupScreen
          familyMembers={familyMembers}
          draftMember={draftMember}
          onDraftChange={(field, value) => setDraftMember((prev) => ({ ...prev, [field]: value }))}
          onAddMember={handleAddMember}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'ingredients' && (
        <IngredientScreen
          ingredientInput={ingredientInput}
          setIngredientInput={setIngredientInput}
          onApply={applyIngredients}
          onBack={() => setScreen('home')}
        />
      )}
    </SafeAreaView>
  );
}
