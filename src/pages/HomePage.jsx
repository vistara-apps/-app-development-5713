import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ChefHat, Sparkles, Clock, ShoppingCart, Brain, Zap } from 'lucide-react'

const HomePage = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: Sparkles,
      title: 'Thematic Relevance Engine',
      description: 'Get recipes perfectly matched to your selected themes, dietary needs, and available time.',
    },
    {
      icon: ShoppingCart,
      title: 'Smart Pantry & Grocery Sync',
      description: 'Auto-detect pantry items and generate precise shopping lists for your meal plans.',
    },
    {
      icon: Brain,
      title: 'AI-Driven Personalization',
      description: 'OpenAI-powered assistant explains selections and offers intelligent substitutions.',
    },
  ]

  const themes = [
    'Mediterranean',
    'Asian Fusion', 
    'Comfort Food',
    'Summer Fresh',
    'Quick & Easy',
    'Plant-Based'
  ]

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary rounded-full">
                <ChefHat className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Daily, theme-perfect recipes<br />
              <span className="text-primary">tailored to your palate</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              FlavorFlux delivers personalized recipe recommendations aligned with your themes, 
              dietary needs, time constraints, and pantry inventory—with AI-assisted planning 
              and auto grocery lists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link to="/dashboard" className="btn-primary inline-flex items-center">
                  <Zap className="h-5 w-5 mr-2" />
                  Go to Dashboard
                </Link>
              ) : (
                <Link to="/onboarding" className="btn-primary inline-flex items-center">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Start Cooking Smarter
                </Link>
              )}
              <button className="btn-secondary inline-flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-surface">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How FlavorFlux Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform eliminates decision fatigue and streamlines 
              your cooking experience from planning to plate.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Themes Preview */}
      <div className="py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore Recipe Themes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from curated themes that match your mood, season, and lifestyle.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {themes.map((theme, index) => (
              <div
                key={index}
                className="card text-center hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                    {theme}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-primary to-purple-600">
        <div className="max-w-container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Cooking?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of home cooks who've discovered the joy of 
            perfectly matched, stress-free meal planning.
          </p>
          {!user && (
            <Link
              to="/onboarding"
              className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Get Started Free
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage