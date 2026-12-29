import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Discover from './pages/Discover';
import RecipeDetail from './pages/RecipeDetail';
import Dashboard from './pages/Dashboard';
import MyRecipes from './pages/MyRecipes';
import RecipeForm from './pages/RecipeForm';
import Favorites from './pages/Favorites';
import MealPlanner from './pages/MealPlanner';
import Shopping from './pages/Shopping';
import Profile from './pages/Profile';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="discover" element={<Discover />} />
              <Route path="recipes/:id" element={<RecipeDetail />} />
            </Route>

            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="my-recipes" element={<MyRecipes />} />
              <Route path="recipes/new" element={<RecipeForm />} />
              <Route path="recipes/:id/edit" element={<RecipeForm />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="planner" element={<MealPlanner />} />
              <Route path="shopping" element={<Shopping />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
