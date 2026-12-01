import React from 'react'

const Cart = () => {
    const items = ["iPhone", "iPad", "Airpod", "Macbook"]
    return (
        <div>
            <h2>Cart</h2>
            {items.length > 0 && <h3>You have {items.length} items in your cart.</h3>}

        <ul>
            <h4>Product List:</h4>
            {items.map((item) => (
                <li key={Math.random()}>{item}</li>
            ))}
        </ul>

        </div>
    )
}

export default Cart