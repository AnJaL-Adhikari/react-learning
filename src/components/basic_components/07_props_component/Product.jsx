import React from 'react'


/*

const App = () => {
  return (
    <Product name="Laptop" price={2900} />
  )
}

 */
const Product = (props) => {
  return (
    <div>
        <h2>Product's Name: {props.name}</h2>
        <p>Product's Price: {props.price}</p>
    </div>
  )
}

export default Product