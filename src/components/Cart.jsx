import React from 'react'

const Cart = ({items}) => {
  return (
    <div>
      <h2>Shopping Cart</h2>
      <ul>
        {/* TODO: Include items here in li tags with text 'ITEM.NAME is in your cart.' */
        items.map((item)=>
        <li key={item.id}>{item.name} is added to your cart</li>)
        }
      </ul>
    </div>
  )
}

export default Cart
