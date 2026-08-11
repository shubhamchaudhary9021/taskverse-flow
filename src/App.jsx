import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import { GamificationProvider } from './contexts/GamificationContext';
import { TasksProvider } from './contexts/TasksContext';
import { HabitsProvider } from './contexts/HabitsContext';
import { AIProvider } from './contexts/AIContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { RewardsProvider } from './contexts/RewardsContext';
import Rewards from './pages/Rewards';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AppLayout from './layouts/AppLayout';
import LandingPage from './pages/LandingPage';
import NotFound from './pages/NotFound';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Kanban from './pages/Kanban';
import Calendar from './pages/Calendar';
import Habits from './pages/Habits';
import Analytics from './pages/Analytics';
import AIAssistant from './pages/AIAssistant';
import Achievements from './pages/Achievements';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { ROUTES } from './constants/routes';

/**
 * All providers, outermost first. GamificationProvider sits above
 * Tasks/HabitsProvider because both award XP/coins via useGamification().
 * AI/Settings don't depend on anything else but live alongside the rest of
 * the app-domain providers for consistency.
 */
function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <UserProvider>
        <SettingsProvider>
          <GamificationProvider>
            <RewardsProvider>
              <TasksProvider>
                <HabitsProvider>
                  <AIProvider>{children}</AIProvider>
                </HabitsProvider>
              </TasksProvider>
            </RewardsProvider>
          </GamificationProvider>
        </SettingsProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

/** Split out so it can call useTheme() -- Toaster's colors need to be theme-aware too. */
function AppContent() {
  const { isDark } = useTheme();

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: isDark ? '#141828' : '#FFFFFF',
            color: isDark ? '#E7E9F5' : '#16192B',
            border: `1px solid ${isDark ? '#232842' : '#E2E5F1'}`,
          },
        }}
      />
      <Routes>
        <Route path={ROUTES.HOME} element={<LandingPage />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.TASKS} element={<Tasks />} />
          <Route path={ROUTES.KANBAN} element={<Kanban />} />
          <Route path={ROUTES.CALENDAR} element={<Calendar />} />
          <Route path={ROUTES.HABITS} element={<Habits />} />
          <Route path={ROUTES.ANALYTICS} element={<Analytics />} />
          <Route path={ROUTES.AI_ASSISTANT} element={<AIAssistant />} />
          <Route path={ROUTES.ACHIEVEMENTS} element={<Achievements />} />
          <Route path={ROUTES.REWARDS} element={<Rewards />} />
          <Route path={ROUTES.PROFILE} element={<Profile />} />
          <Route path={ROUTES.SETTINGS} element={<Settings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}

export default App;
