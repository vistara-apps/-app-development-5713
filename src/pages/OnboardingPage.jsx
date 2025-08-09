import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { ChefHat, ArrowRight, Clock, Check } from 'lucide-react'

const OnboardingPage = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [isSignUp, setIsSignUp] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { signUp, signIn } = useAuth()
  const {
    selectedThemes,
    setSelectedThemes,
    dietaryConstraints,
    setDietaryConstraints,
    timeConstraints,
    setTimeConstraints,
    availableThemes,
    availableDietaryConstraints,
  } = useTheme()
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (isSignUp && formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const { error: authError } = isSignUp 
        ? await signUp(formData.email, formData.password)
        : await signIn(formData.email, formData.password)

      if (authError) {
        setError(authError.message)
      } else {
        if (isSignUp) {
          setStep(2)
        } else {
          navigate('/dashboard')
        }
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleThemeToggle = (theme) => {
    setSelectedThemes(prev => 
      prev.includes(theme)
        ? prev.filter(t => t !== theme)
        : [...prev, theme]
    )
  }

  const handleDietaryToggle = (constraint) => {
    setDietaryConstraints(prev =>
      prev.includes(constraint)
        ? prev.filter(c => c !== constraint)
        : [...prev, constraint]
    )
  }

  const handleCompleteOnboarding = () => {
    navigate('/dashboard')
  }

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center px-6">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary rounded-full">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome to FlavorFlux
            </h1>
            <p className="text-gray-600">
              {isSignUp ? 'Create your account to get started' : 'Sign in to continue'}
            </p>
          </div>

          <div className="card">
            <form onSubmit={handleAuth} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input w-full"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="input w-full"
                  placeholder="Enter your password"
                />
              </div>

              {isSignUp && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    id="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="input w-full"
                    placeholder="Confirm your password"
                  />
                </div>
              )}

              {error && (
                <div className="text-red-600 text-sm text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50"
              >
                {loading ? 'Loading...' : isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-primary hover:underline text-sm"
              >
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Let's Personalize Your Experience
            </h1>
            <p className="text-lg text-gray-600">
              Tell us about your cooking preferences so we can recommend the perfect recipes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Themes Selection */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Choose Your Favorite Themes
              </h3>
              <p className="text-gray-600 mb-6">
                Select the cooking styles and cuisines you enjoy most.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {availableThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeToggle(theme.name)}
                    className={`p-4 rounded-lg border text-left transition-all ${
                      selectedThemes.includes(theme.name)
                        ? 'border-primary bg-purple-50 text-primary'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{theme.name}</h4>
                        <p className="text-sm text-gray-500 mt-1">{theme.description}</p>
                      </div>
                      {selectedThemes.includes(theme.name) && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Constraints */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Dietary Preferences
              </h3>
              <p className="text-gray-600 mb-6">
                Let us know about any dietary restrictions or preferences.
              </p>
              <div className="space-y-3">
                {availableDietaryConstraints.map((constraint) => (
                  <button
                    key={constraint.id}
                    onClick={() => handleDietaryToggle(constraint.name)}
                    className={`w-full p-3 rounded-lg border text-left transition-all ${
                      dietaryConstraints.includes(constraint.name)
                        ? 'border-primary bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-medium">{constraint.name}</span>
                        <span className="text-sm text-gray-500 ml-2">({constraint.type})</span>
                      </div>
                      {dietaryConstraints.includes(constraint.name) && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Time Constraints */}
              <div className="mt-8">
                <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Typical Cooking Time
                </h4>
                <div className="space-y-3">
                  {[15, 30, 45, 60].map((time) => (
                    <button
                      key={time}
                      onClick={() => setTimeConstraints(time)}
                      className={`w-full p-3 rounded-lg border text-left transition-all ${
                        timeConstraints === time
                          ? 'border-primary bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{time} minutes or less</span>
                        {timeConstraints === time && (
                          <Check className="h-5 w-5 text-primary" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={handleCompleteOnboarding}
              disabled={selectedThemes.length === 0}
              className="btn-primary inline-flex items-center disabled:opacity-50"
            >
              Complete Setup
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default OnboardingPage