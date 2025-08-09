import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Clock, Users, Heart, Star, ChefHat, ShoppingCart, Printer } from 'lucide-react'
import AgentChat from '../components/AgentChat'

const RecipePage = () => {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('recipe')
  const [servings, setServings] = useState(4)

  useEffect(() => {
    // Mock recipe data - in real app, fetch from API using id
    const mockRecipe = {
      id: 1,
      title: "Mediterranean Quinoa Bowl",
      description: "A healthy and flavorful bowl packed with fresh vegetables, quinoa, and a tangy lemon dressing.",
      cookingTime: "25 minutes",
      prepTime: "15 minutes",
      difficulty: "Easy",
      rating: 4.8,
      reviewCount: 247,
      servings: 4,
      calories: 320,
      tags: ["Mediterranean", "Healthy", "Vegetarian", "Quick"],
      ingredients: [
        { name: "Quinoa", amount: 1, unit: "cup", pantryHas: true },
        { name: "Cherry tomatoes", amount: 200, unit: "g", pantryHas: false },
        { name: "Cucumber", amount: 1, unit: "piece", pantryHas: false },
        { name: "Red onion", amount: 0.5, unit: "piece", pantryHas: true },
        { name: "Feta cheese", amount: 100, unit: "g", pantryHas: false },
        { name: "Olive oil", amount: 3, unit: "tbsp", pantryHas: true },
        { name: "Lemon juice", amount: 2, unit: "tbsp", pantryHas: false },
        { name: "Fresh herbs", amount: 0.25, unit: "cup", pantryHas: false }
      ],
      instructions: [
        {
          step: 1,
          title: "Cook the quinoa",
          description: "Rinse quinoa under cold water. In a saucepan, bring 2 cups of water to boil, add quinoa, reduce heat and simmer covered for 15 minutes.",
          time: "15 min"
        },
        {
          step: 2,
          title: "Prepare vegetables",
          description: "While quinoa cooks, dice the cucumber, halve the cherry tomatoes, and thinly slice the red onion.",
          time: "5 min"
        },
        {
          step: 3,
          title: "Make dressing",
          description: "In a small bowl, whisk together olive oil, lemon juice, salt, and pepper to taste.",
          time: "2 min"
        },
        {
          step: 4,
          title: "Assemble bowl",
          description: "Fluff quinoa with a fork and let cool slightly. Combine with vegetables, crumbled feta, and fresh herbs.",
          time: "3 min"
        },
        {
          step: 5,
          title: "Dress and serve",
          description: "Drizzle with dressing and toss gently. Serve immediately or chill for later.",
          time: "1 min"
        }
      ],
      nutrition: {
        calories: 320,
        protein: 12,
        carbs: 42,
        fat: 14,
        fiber: 6
      },
      tips: [
        "Toast quinoa in a dry pan before cooking for extra nutty flavor",
        "Make extra dressing - it keeps well in the fridge for a week",
        "Add protein like grilled chicken or chickpeas for a heartier meal"
      ]
    }

    setRecipe(mockRecipe)
    setLoading(false)
  }, [id])

  const adjustIngredientAmount = (amount, originalServings, newServings) => {
    return (amount * newServings / originalServings).toFixed(2).replace(/\.?0+$/, '')
  }

  const generateShoppingList = () => {
    const missingIngredients = recipe.ingredients.filter(ing => !ing.pantryHas)
    return missingIngredients
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-container mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-64 bg-gray-200 rounded mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-32 bg-gray-200 rounded"></div>
                <div className="h-96 bg-gray-200 rounded"></div>
              </div>
              <div className="h-96 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-container mx-auto px-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Recipe not found</h1>
          <p className="text-gray-600">The recipe you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-container mx-auto px-6">
        {/* Recipe Header */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {recipe.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {recipe.title}
              </h1>
              
              <p className="text-lg text-gray-600 mb-6">
                {recipe.description}
              </p>

              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-1" />
                  <span className="font-medium">{recipe.rating}</span>
                  <span className="text-gray-500 ml-1">({recipe.reviewCount} reviews)</span>
                </div>
                <button className="flex items-center text-red-500 hover:text-red-600">
                  <Heart className="h-5 w-5 mr-1" />
                  Save Recipe
                </button>
                <button className="flex items-center text-gray-600 hover:text-gray-800">
                  <Printer className="h-5 w-5 mr-1" />
                  Print
                </button>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <Clock className="h-6 w-6 text-primary mx-auto mb-1" />
                  <p className="text-sm font-medium text-gray-900">{recipe.cookingTime}</p>
                  <p className="text-xs text-gray-500">Total Time</p>
                </div>
                <div className="text-center">
                  <Users className="h-6 w-6 text-primary mx-auto mb-1" />
                  <p className="text-sm font-medium text-gray-900">{recipe.servings} servings</p>
                  <p className="text-xs text-gray-500">Serves</p>
                </div>
                <div className="text-center">
                  <ChefHat className="h-6 w-6 text-primary mx-auto mb-1" />
                  <p className="text-sm font-medium text-gray-900">{recipe.difficulty}</p>
                  <p className="text-xs text-gray-500">Difficulty</p>
                </div>
                <div className="text-center">
                  <span className="text-primary text-xl font-bold">{recipe.calories}</span>
                  <p className="text-xs text-gray-500">Calories</p>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <ChefHat className="h-16 w-16 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Recipe Content */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
              {[
                { id: 'recipe', label: 'Recipe' },
                { id: 'ingredients', label: 'Ingredients' },
                { id: 'nutrition', label: 'Nutrition' },
                { id: 'tips', label: 'Tips' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="card">
              {activeTab === 'recipe' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Instructions</h3>
                  <div className="space-y-6">
                    {recipe.instructions.map((instruction) => (
                      <div key={instruction.step} className="flex">
                        <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium mr-4">
                          {instruction.step}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{instruction.title}</h4>
                            <span className="text-sm text-gray-500">{instruction.time}</span>
                          </div>
                          <p className="text-gray-600">{instruction.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Ingredients</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Servings:</span>
                      <div className="flex items-center border rounded-md">
                        <button
                          onClick={() => setServings(Math.max(1, servings - 1))}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-3 py-1 border-x">{servings}</span>
                        <button
                          onClick={() => setServings(servings + 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {recipe.ingredients.map((ingredient, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          ingredient.pantryHas ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            className="mr-3 rounded"
                            defaultChecked={ingredient.pantryHas}
                          />
                          <span className={ingredient.pantryHas ? 'text-green-700' : 'text-gray-700'}>
                            {ingredient.name}
                          </span>
                          {ingredient.pantryHas && (
                            <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                              In pantry
                            </span>
                          )}
                        </div>
                        <span className="font-medium">
                          {adjustIngredientAmount(ingredient.amount, recipe.servings, servings)} {ingredient.unit}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button className="btn-primary w-full mt-6 inline-flex items-center justify-center">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Generate Shopping List ({generateShoppingList().length} items)
                  </button>
                </div>
              )}

              {activeTab === 'nutrition' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Nutrition Information</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {Object.entries(recipe.nutrition).map(([key, value]) => (
                      <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                        <p className="text-sm text-gray-600 capitalize">
                          {key === 'carbs' ? 'Carbohydrates' : key}
                          {key !== 'calories' && <span className="lowercase">g</span>}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    * Nutrition information is estimated and may vary based on cooking methods and ingredient brands.
                  </p>
                </div>
              )}

              {activeTab === 'tips' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Chef's Tips</h3>
                  <div className="space-y-4">
                    {recipe.tips.map((tip, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 bg-accent rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <span className="text-xs font-bold text-gray-800">{index + 1}</span>
                        </div>
                        <p className="text-gray-700">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Shopping List */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Shopping List</h3>
              <div className="space-y-2 mb-4">
                {generateShoppingList().slice(0, 4).map((ingredient, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-700">{ingredient.name}</span>
                    <span className="text-gray-500">
                      {adjustIngredientAmount(ingredient.amount, recipe.servings, servings)} {ingredient.unit}
                    </span>
                  </div>
                ))}
              </div>
              <button className="btn-secondary w-full text-sm">
                View Full List ({generateShoppingList().length} items)
              </button>
            </div>

            {/* AI Assistant */}
            <div className="h-96">
              <AgentChat variant="compact" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipePage