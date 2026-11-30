'use client'

import React from 'react'
import {useTheme} from '../contexts/ThemeContext'

export default function ThemeToggle() {
    const {theme, toggleTheme} = useTheme()

    return (
        <div>
            <h3>Theme Toggle</h3>
            <p>Current Theme: {theme}</p>

            <button onClick={toggleTheme} className="theme-btn">
                Switch to {theme === 'light' ? 'dark' : 'light'} Mode
            </button>
        </div>
    )
}