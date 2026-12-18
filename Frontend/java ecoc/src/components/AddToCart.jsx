import React from 'react'
import {useCart} from "./CartContext";

function AddToCart() {
    const {cartItems, removeFromCart,increaseQty, decreaseQty} =useCart();

    if(!cartItems.length){
        return <h3>Cart is Empty</h3>
    }

    const totalAmount= cartItems.reduce(
      (sum,item) =>sum+item.price * item.quantity,0
    )

   
  return (
    <div className='container mt-4'>
      <h2>Your Cart</h2>
      {cartItems.map((item)=>(
        <div key={item.id}
        className='d-flex justify-content-between align-items-center border p-3 mb-2'>

          <img
          src={item.imageUrl}
          alt={item.name}
          style={{
            width:"80px",
            height:"80px",
            objectFit:"cover",
            borderRadius:"8px"
          }}/>
            <div>
                <h5>{item.name}</h5>
                <p>Price:${item.price}</p>
                <p>Total:${item.price*item.quantity}</p>
                
            </div>
            <div className='d-flex align-items-center gap-2'>
              <button className='btn btn-secondary' onClick={()=>decreaseQty(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button className='btn btn-secondary' onClick={()=>increaseQty(item.id)}>+</button>
            <button className='btn btn-danger px-4 py-2'
            onClick={()=>removeFromCart(item.id)}>Remove
            </button>
            
            </div>
        </div>
      ))}
    </div>
  )
}

export default AddToCart
