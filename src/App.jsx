import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import OnboardingPage from './pages/OnboardingPage'
import PantryPage from './pages/PantryPage'
import RecipePage from './pages/RecipePage'
import SubscriptionPage from './pages/SubscriptionPage'

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/pantry" element={<PantryPage />} />
              <Route path="/recipe/:id" element={<RecipePage />} />
              <Route path="/subscription" element={<SubscriptionPage />} />
            </Routes>
          </AppShell>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App