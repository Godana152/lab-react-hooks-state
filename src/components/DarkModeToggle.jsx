import React from 'react'
import  styles from '../styles/DarkMode.module.css'


const DarkModeToggle = ({theme,toggleTheme}) => {
  // TODO: Implement dark mode toggle logic
  

  return (
      <button  onClick={toggleTheme}>
        switch to
        {theme === "light" ? " dark ":" light "} mode</button>
  
  
  )
}

export default DarkModeToggle
