import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { recipeService } from '../services/recipeService'
import AgentChat from '../components/AgentChat'
import { Calendar, Clock, Users, Heart, ChefHat, Sparkles, RefreshCw } from 'lucide-react'

const DashboardPage = () => {
  const { user } = useAuth()
  const { selectedThemes, dietaryConstraints, timeConstraints } = useTheme()
  const [todaysRecipe, setTodaysRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [pantryItems] = useState([
    { itemName: 'olive oil', quantity: 1, unit: 'bottle' },
    { itemName: 'garlic', quantity: 3, unit: 'cloves' },
    { itemName: 'onion', quantity: 2, unit: 'pieces' },
    { itemName: 'rice', quantity: 1, unit: 'kg' },
    { itemName: 'chicken breast', quantity: 500, unit: 'g' },
  ])

  useEffect(() => {
    generateTodaysRecipe()
  }, [selectedThemes, dietaryConstraints, timeConstraints])

  const generateTodaysRecipe = async () => {
    setLoading(true)
    try {
      const preferences = {
        themes: selectedThemes.length > 0 ? selectedThemes : ['Quick & Easy'],
        dietaryConstraints,
        timeConstraints,
        pantryItems: pantryItems.map(item => item.itemName)
      }
      
      const recipe = await recipeService.generateRecommendations(preferences)
      setTodaysRecipe(recipe)
    } catch (error) {
      console.error('Error generating recipe:', error)
      setTodaysRecipe(recipeService.getFallbackRecipe())
    } finally {
      setLoading(false)
    }
  }

  const handleRecipeGenerated = (recipe) => {
    setTodaysRecipe(recipe)
  }

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-container mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.email?.split('@')[0]}!
              </h1>
              <p className="text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {formatDate()}
              </p>
            </div>
            <button
              onClick={generateTodaysRecipe}
              disabled={loading}
              className="btn-secondary inline-flex items-center"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              New Recipe
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Recipe */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <ChefHat className="h-6 w-6 mr-2 text-primary" />
                  Today's Recipe
                </h2>
                <div className="flex items-center text-sm text-gray-500">
                  <Sparkles className="h-4 w-4 mr-1" />
                  AI Recommended
                </div>
              </div>

              {loading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="space-y-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-4 bg-gray-200 rounded"></div>
                    ))}
                  </div>
                </div>
              ) : todaysRecipe ? (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {todaysRecipe.title}
                  </h3>
                  
                  <div className="flex items-center space-x-6 mb-6 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {todaysRecipe.cookingTime}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      4 servings
                    </div>
                    <button className="flex items-center text-red-500 hover:text-red-600">
                      <Heart className="h-4 w-4 mr-1" />
                      Save Recipe
                    </button>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                    <h4 className="font-medium text-purple-900 mb-2">Why this recipe?</h4>
                    <p className="text-purple-700 text-sm">{todaysRecipe.matchReason}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Ingredients</h4>
                      <ul className="space-y-2">
                        {todaysRecipe.ingredients.map((ingredient, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Instructions</h4>
                      <ol className="space-y-2">
                        {todaysRecipe.instructions.map((step, index) => (
                          <li key={index} className="flex text-sm">
                            <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs mr-3 mt-0.5">
                              {index + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-6 flex space-x-4">
                    <button className="btn-primary">Start Cooking</button>
                    <button className="btn-secondary">Add to Meal Plan</button>
                    <button className="btn-secondary">Generate Shopping List</button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Unable to load today's recipe. Please try again.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Your Kitchen</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Pantry Items</span>
                  <span className="font-medium">{pantryItems.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Favorite Themes</span>
                  <span className="font-medium">{selectedThemes.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Dietary Preferences</span>
                  <span className="font-medium">{dietaryConstraints.length}</span>
                </div>
              </div>
            </div>

            {/* Recent Pantry Items */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Pantry Snapshot</h3>
              <div className="space-y-2">
                {pantryItems.slice(0, 5).map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">{item.itemName}</span>
                    <span className="text-gray-500">{item.quantity} {item.unit}</span>
                  </div>
                ))}
              </div>
              <button className="text-primary text-sm mt-3 hover:underline">
                View All Items →
              </button>
            </div>

            {/* AI Assistant */}
            <div className="h-96">
              <AgentChat 
                variant="compact" 
                onRecipeGenerated={handleRecipeGenerated}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage