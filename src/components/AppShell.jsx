import React from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ChefHat, Home, User, ShoppingCart, BookOpen, Settings } from 'lucide-react'

const AppShell = ({ children, variant = 'default' }) => {
  const { user, signOut } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Dashboard', href: '/dashboard', icon: BookOpen },
    { name: 'Pantry', href: '/pantry', icon: ShoppingCart },
    { name: 'Subscription', href: '/subscription', icon: Settings },
  ]

  const shellClasses = variant === 'glass' 
    ? 'min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 backdrop-blur-sm'
    : 'min-h-screen bg-bg'

  return (
    <div className={shellClasses}>
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-200">
        <div className="max-w-container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-gray-900">FlavorFlux</span>
            </Link>

            {/* Navigation */}
            {user && (
              <nav className="hidden md:flex space-x-8">
                {navigation.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-primary bg-purple-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>
            )}

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <ConnectButton />
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {user.email}
                  </span>
                  <button
                    onClick={signOut}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/onboarding"
                  className="btn-primary"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-20">
        <div className="max-w-container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ChefHat className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-gray-900">FlavorFlux</span>
            </div>
            <p className="text-sm text-gray-600">
              Daily, theme-perfect recipes tailored to your palate.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell