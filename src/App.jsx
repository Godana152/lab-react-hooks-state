import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'
import  { sampleProducts } from './components/ProductList'


const App = () => {
  // TODO: Implement state for dark mode toggle
  const [theme,setTheme] = useState("light")
  function toggleTheme(){ 
   setTheme((prevTheme)=>prevTheme==="light" ?"dark":"light")}

  

  // TODO: Implement state for cart management
  const[items,setItems]= useState([])

  function addNewItem(product){
    setItems((prevItems)=>{
      const existing = prevItems.find((item)=> item.id === product.id);

      if(existing){
        return prevItems.map((item)=>item.id === product.id
        ?{...item,quantity:item.quantity+1}
      : item)
      }


      return [...prevItems,{...product, quantity: 1}]})

  }


  // TODO: Implement state for category filtering
  const[category,setCategory]=useState("all")
  function filterCategory(e){
    setCategory(e.target.value)
  }

  const filteredProducts = category === "all" ? sampleProducts: sampleProducts.filter((product)=>product.category === category)

  return (
    <div className={theme==="dark" ?"dark-mode": "light-mode"}>
   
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
      <select value={category} onChange={filterCategory}>
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList 
      products={filteredProducts}
      addToCart ={addNewItem} />

      {/* TODO: Implement and render Cart component */}
      <Cart items={items}/>
    </div>
  )
}

export default App
