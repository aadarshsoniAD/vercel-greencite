import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { GreenBiteProvider } from './context/GreenBiteContext';
import { AiLoggerPage } from './pages/AiLoggerPage';
import { AuthPage } from './pages/AuthPage';
import { GoalSetupPage } from './pages/GoalSetupPage';
import { HomePage } from './pages/HomePage';
import { IngredientsLibraryPage } from './pages/IngredientsLibraryPage';
import { NutritionLogPage } from './pages/NutritionLogPage';
import { RecipeDetailsPage } from './pages/RecipeDetailsPage';
import { RecipesPage } from './pages/RecipesPage';
import { WeeklyProgressPage } from './pages/WeeklyProgressPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <GreenBiteProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />

            {/* Private pages (must be logged in) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/goal-setup" element={<GoalSetupPage />} />
              <Route path="/nutrition-log" element={<NutritionLogPage />} />
              <Route path="/ai-logger" element={<AiLoggerPage />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/recipes/:slug" element={<RecipeDetailsPage />} />
              <Route path="/ingredients" element={<IngredientsLibraryPage />} />
              <Route path="/weekly-progress" element={<WeeklyProgressPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </GreenBiteProvider>
    </AuthProvider>
  );
};

export default App;
