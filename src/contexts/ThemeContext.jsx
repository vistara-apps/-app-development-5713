import React, { createContext, useContext, useState } from 'react'

const ThemeContext = createContext({})

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [selectedThemes, setSelectedThemes] = useState([])
  const [dietaryConstraints, setDietaryConstraints] = useState([])
  const [timeConstraints, setTimeConstraints] = useState(30)

  const availableThemes = [
    { id: 1, name: 'Mediterranean', seasonality: 'all', description: 'Fresh, healthy Mediterranean cuisine' },
    { id: 2, name: 'Asian Fusion', seasonality: 'all', description: 'Bold flavors from across Asia' },
    { id: 3, name: 'Comfort Food', seasonality: 'winter', description: 'Warming, hearty dishes' },
    { id: 4, name: 'Summer Fresh', seasonality: 'summer', description: 'Light, refreshing summer meals' },
    { id: 5, name: 'Quick & Easy', seasonality: 'all', description: '30-minute meals' },
    { id: 6, name: 'Plant-Based', seasonality: 'all', description: 'Delicious vegetarian and vegan options' },
  ]

  const availableDietaryConstraints = [
    { id: 1, name: 'Vegetarian', type: 'diet' },
    { id: 2, name: 'Vegan', type: 'diet' },
    { id: 3, name: 'Gluten-Free', type: 'allergy' },
    { id: 4, name: 'Dairy-Free', type: 'allergy' },
    { id: 5, name: 'Keto', type: 'diet' },
    { id: 6, name: 'Paleo', type: 'diet' },
    { id: 7, name: 'Low-Carb', type: 'diet' },
  ]

  const value = {
    selectedThemes,
    setSelectedThemes,
    dietaryConstraints,
    setDietaryConstraints,
    timeConstraints,
    setTimeConstraints,
    availableThemes,
    availableDietaryConstraints,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}