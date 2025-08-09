import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Utensils, Clock, ShoppingCart } from 'lucide-react'
import { recipeService } from '../services/recipeService'

const AgentChat = ({ variant = 'withTools', onRecipeGenerated }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! I'm your culinary assistant. I can help you find recipes, explain cooking techniques, suggest substitutions, and create shopping lists. What would you like to cook today?",
      timestamp: new Date(),
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      // Simple keyword-based response system for demo
      let botResponse = await generateBotResponse(inputValue)
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Error generating response:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: "I'm sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const generateBotResponse = async (userInput) => {
    const input = userInput.toLowerCase()
    
    // Recipe request
    if (input.includes('recipe') || input.includes('cook') || input.includes('make')) {
      const mockPreferences = {
        themes: ['Quick & Easy'],
        dietaryConstraints: [],
        timeConstraints: 30,
        pantryItems: ['olive oil', 'garlic', 'onion']
      }
      
      const recipe = await recipeService.generateRecommendations(mockPreferences)
      onRecipeGenerated?.(recipe)
      
      return `I found a great recipe for you! **${recipe.title}**\n\n${recipe.matchReason}\n\nCooking time: ${recipe.cookingTime}\n\nWould you like me to generate a shopping list for this recipe?`
    }
    
    // Substitution help
    if (input.includes('substitute') || input.includes('replace')) {
      return "I'd be happy to help with substitutions! What ingredient are you looking to replace? I can suggest alternatives based on dietary needs, availability, or taste preferences."
    }
    
    // Shopping list
    if (input.includes('shopping') || input.includes('grocery')) {
      return "I can create a smart shopping list for you! Just tell me which recipe you're planning to make, and I'll check what you already have in your pantry to generate a precise list of what you need to buy."
    }
    
    // Cooking tips
    if (input.includes('how to') || input.includes('technique')) {
      return "I'm here to help with cooking techniques! Whether you need help with knife skills, cooking methods, timing, or troubleshooting, just ask me specific questions and I'll guide you through it."
    }
    
    // Default helpful response
    return "I can help you with recipes, cooking techniques, ingredient substitutions, and shopping lists. Try asking me something like:\n\n• 'Find me a quick dinner recipe'\n• 'How do I substitute eggs in baking?'\n• 'Create a shopping list for pasta carbonara'\n• 'How do I properly sear chicken?'"
  }

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const chatClasses = variant === 'compact' 
    ? 'h-96' 
    : 'h-full'

  return (
    <div className={`flex flex-col bg-surface rounded-lg shadow-card border border-gray-200 ${chatClasses}`}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5 text-primary" />
          <span className="font-medium text-gray-900">Culinary Assistant</span>
        </div>
        {variant === 'withTools' && (
          <div className="flex space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
              <Utensils className="h-4 w-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
              <Clock className="h-4 w-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex space-x-2 max-w-xs lg:max-w-md ${
              message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {message.type === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div>
                <div className={`px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {formatTimestamp(message.timestamp)}
                </p>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex space-x-2 max-w-xs lg:max-w-md">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">
                <Bot className="h-4 w-4" />
              </div>
              <div className="px-4 py-2 rounded-lg bg-gray-100">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me about recipes, cooking tips, or ingredients..."
            className="flex-1 input"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="btn-primary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AgentChat