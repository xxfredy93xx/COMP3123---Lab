'use client'

import React, {useContext, useState, useEffect} from 'react'

// Create theme context
const ThemeContext = React.createContext(undefined)

// Provider component
export function ThemeProvider({children}) {

    const [theme, setTheme] = useState('light')
    const [loaded, setLoaded] = useState(false)

    // Get theme from local storage
    useEffect(() => {
        const storedTheme = localStorage.getItem('theme')

        if (storedTheme) {
        setTheme(storedTheme)
    }

        setLoaded(true)
    }, [])

    // Toggle the theme between light and dark
    const toggleTheme = () => {
        setTheme((prevTheme) =>
            prevTheme === 'light' ? 'dark' : 'light'
        )
    }

    // Save the theme whenever it changes
    useEffect(() => {
        if (!loaded) return

        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem("theme", theme)
    }, [theme, loaded])

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

// Custom hook to use the theme context
export function useTheme() {
    const context = useContext(ThemeContext)

    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider')
    }

    return context
}