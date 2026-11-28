import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'
// import 'App.css'

const App = () => {
  // TODO: Implement state for dark mode toggle
  const [theme,setTheme] = useState("light")
  function toggleTheme(){ 
   setTheme((prevTheme)=>prevTheme==="light" ?"dark":"light")}

  

  // TODO: Implement state for cart management
  const[items,setItems]= useState([])

  function addNewItem(product){
    setItems((prevItem)=>[...items,product])
  }

  // TODO: Implement state for category filtering

  return (
    <div className={theme ?"light-mode": "dark-mode"}>
   
      <h1>🛒 Shopping App</h1>
     <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* TODO: Render DarkModeToggle and implement dark mode functionality */}
         <DarkModeToggle
      theme={theme}
      toggleTheme={toggleTheme}/>

      {/* TODO: Implement category filter dropdown */}
      <label>Filter by Category: </label>
      <select>
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList addToCart ={addNewItem} />

      {/* TODO: Implement and render Cart component */}
      <Cart items={items}/>
    </div>
  )
}

export default App
