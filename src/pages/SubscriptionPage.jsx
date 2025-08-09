import React, { useState } from 'react'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { Check, Zap, Star, Crown, Sparkles, ShoppingCart, Brain } from 'lucide-react'

const SubscriptionPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [billingCycle, setBillingCycle] = useState('monthly')
  const [paid, setPaid] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const { createSession } = usePaymentContext()

  const plans = {
    basic: {
      name: 'Basic',
      icon: Zap,
      monthly: 4.99,
      yearly: 49.99,
      features: [
        'Daily recipe recommendations',
        'Basic pantry tracking',
        'Simple shopping lists',
        'Email support',
        'Mobile app access'
      ],
      limitations: [
        'Limited to 3 themes',
        'Basic dietary filters',
        'No AI chat assistant'
      ]
    },
    pro: {
      name: 'Pro',
      icon: Star,
      monthly: 9.99,
      yearly: 99.99,
      popular: true,
      features: [
        'Everything in Basic',
        'Unlimited themes & filters',
        'AI culinary assistant',
        'Smart pantry sync',
        'Meal planning calendar',
        'Advanced nutrition tracking',
        'Recipe substitutions',
        'Priority support'
      ],
      limitations: []
    },
    premium: {
      name: 'Premium',
      icon: Crown,
      monthly: 19.99,
      yearly: 199.99,
      features: [
        'Everything in Pro',
        'Family meal planning',
        'Custom recipe creation',
        'Grocery delivery integration',
        'Nutritionist consultations',
        'Exclusive chef content',
        'White-glove onboarding',
        '24/7 phone support'
      ],
      limitations: []
    }
  }

  const handleSubscribe = async (planName) => {
    setLoading(true)
    try {
      const plan = plans[planName]
      const amount = billingCycle === 'monthly' ? plan.monthly : plan.yearly
      
      await createSession(`$${amount}`)
      setPaid(true)
      
      // In a real app, you would redirect to success page or update user subscription
      setTimeout(() => {
        alert(`Successfully subscribed to ${plan.name} plan!`)
      }, 1000)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (paid) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="card">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Welcome to FlavorFlux Pro!
            </h2>
            <p className="text-gray-600 mb-6">
              Your subscription is now active. Enjoy unlimited access to all our premium features.
            </p>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="btn-primary w-full"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg py-12">
      <div className="max-w-container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your FlavorFlux Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Unlock the full potential of AI-powered meal planning with features 
            tailored to your cooking style and dietary needs.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={billingCycle === 'monthly' ? 'text-gray-900 font-medium' : 'text-gray-500'}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                billingCycle === 'yearly' ? 'bg-primary' : 'bg-gray-300'
              }`}
            >
              <div className={`absolute w-5 h-5 bg-white rounded-full top-1 transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-1'
              }`} />
            </button>
            <span className={billingCycle === 'yearly' ? 'text-gray-900 font-medium' : 'text-gray-500'}>
              Yearly
            </span>
            {billingCycle === 'yearly' && (
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium">
                Save 17%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {Object.entries(plans).map(([key, plan]) => {
            const Icon = plan.icon
            const price = billingCycle === 'monthly' ? plan.monthly : plan.yearly
            const isSelected = selectedPlan === key
            
            return (
              <div
                key={key}
                className={`relative card cursor-pointer transition-all hover:shadow-lg ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                } ${isSelected ? 'ring-2 ring-primary' : ''}`}
                onClick={() => setSelectedPlan(key)}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full ${
                      plan.popular ? 'bg-primary text-white' : 'bg-purple-100 text-primary'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">${price}</span>
                    <span className="text-gray-500">/{billingCycle.slice(0, -2)}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations.map((limitation, index) => (
                    <div key={index} className="flex items-center opacity-60">
                      <span className="w-4 h-4 mr-3 flex-shrink-0 text-gray-400">×</span>
                      <span className="text-sm text-gray-500">{limitation}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleSubscribe(key)}
                  disabled={loading}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 ${
                    plan.popular
                      ? 'bg-primary text-white hover:opacity-90'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {loading ? 'Processing...' : `Choose ${plan.name}`}
                </button>
              </div>
            )
          })}
        </div>

        {/* Features Highlight */}
        <div className="bg-gradient-to-r from-primary to-purple-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Why Choose FlavorFlux Pro?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of home cooks who've transformed their kitchen experience 
            with AI-powered meal planning and smart pantry management.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Brain className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">AI-Powered</h3>
              <p className="opacity-90 text-sm">
                Smart recommendations based on your preferences, dietary needs, and pantry inventory.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <ShoppingCart className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Smart Integration</h3>
              <p className="opacity-90 text-sm">
                Seamlessly sync with your pantry and generate precise shopping lists automatically.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Personalized</h3>
              <p className="opacity-90 text-sm">
                Recipes that match your themes, time constraints, and cooking skill level perfectly.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                q: "Can I change my plan anytime?",
                a: "Yes! You can upgrade, downgrade, or cancel your subscription at any time from your account settings."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards and cryptocurrency payments through secure wallet connections."
              },
              {
                q: "Is there a free trial?",
                a: "Yes! All new users get a 7-day free trial of Pro features when they sign up."
              },
              {
                q: "How does the AI assistant work?",
                a: "Our AI assistant learns from your preferences and provides personalized recipe suggestions, cooking tips, and ingredient substitutions."
              }
            ].map((faq, index) => (
              <div key={index} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionPage