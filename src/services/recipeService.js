import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

// Spoonacular API service
const SPOONACULAR_API_KEY = 'your-spoonacular-key';
const SPOONACULAR_BASE_URL = 'https://api.spoonacular.com/recipes';

export const recipeService = {
  // Generate AI-powered recipe recommendations
  async generateRecommendations(userPreferences) {
    const { themes, dietaryConstraints, timeConstraints, pantryItems } = userPreferences;
    
    const prompt = `Generate a personalized recipe recommendation based on:
    - Themes: ${themes.join(', ')}
    - Dietary constraints: ${dietaryConstraints.join(', ')}
    - Time available: ${timeConstraints} minutes
    - Available pantry items: ${pantryItems.join(', ')}
    
    Please provide a recipe with:
    1. Recipe title
    2. Ingredients list (highlighting pantry items they already have)
    3. Step-by-step instructions
    4. Cooking time
    5. Why this recipe matches their preferences
    
    Format as JSON with fields: title, ingredients, instructions, cookingTime, matchReason`;

    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a helpful culinary assistant that provides personalized recipe recommendations."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1500,
        temperature: 0.7,
      });

      const content = response.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('Error generating AI recommendations:', error);
      return this.getFallbackRecipe();
    }
  },

  // Search recipes using Spoonacular API
  async searchRecipes(query, dietary = [], maxReadyTime = 60) {
    try {
      const params = new URLSearchParams({
        apiKey: SPOONACULAR_API_KEY,
        query,
        diet: dietary.join(','),
        maxReadyTime,
        number: 12,
        addRecipeInformation: true,
      });

      const response = await fetch(`${SPOONACULAR_BASE_URL}/complexSearch?${params}`);
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error searching recipes:', error);
      return [];
    }
  },

  // Get detailed recipe information
  async getRecipeDetails(recipeId) {
    try {
      const response = await fetch(
        `${SPOONACULAR_BASE_URL}/${recipeId}/information?apiKey=${SPOONACULAR_API_KEY}`
      );
      return await response.json();
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      return null;
    }
  },

  // Fallback recipe for when AI fails
  getFallbackRecipe() {
    return {
      title: "Quick Mediterranean Pasta",
      ingredients: [
        "200g pasta",
        "2 tbsp olive oil",
        "3 cloves garlic",
        "1 can diced tomatoes",
        "1/4 cup olives",
        "2 tbsp fresh basil",
        "Salt and pepper to taste"
      ],
      instructions: [
        "Cook pasta according to package directions",
        "Heat olive oil in a large pan",
        "Add minced garlic and cook for 1 minute",
        "Add diced tomatoes and simmer for 5 minutes",
        "Stir in olives and cooked pasta",
        "Season with salt, pepper, and fresh basil"
      ],
      cookingTime: "20 minutes",
      matchReason: "Quick and easy Mediterranean flavors perfect for busy weeknights"
    };
  },

  // Generate shopping list based on recipe and pantry
  generateShoppingList(recipe, pantryItems) {
    const pantryItemNames = pantryItems.map(item => item.itemName.toLowerCase());
    const missingIngredients = recipe.ingredients.filter(ingredient => {
      const ingredientName = ingredient.toLowerCase();
      return !pantryItemNames.some(pantryItem => 
        ingredientName.includes(pantryItem) || pantryItem.includes(ingredientName)
      );
    });

    return {
      missingIngredients,
      totalItems: missingIngredients.length,
      estimatedCost: missingIngredients.length * 3.50 // Rough estimate
    };
  }
};