import React from 'react'

const ProductInfo = () => {

    const product = {
        name : "Laptop",
        price : 1200,
        availability : "In stock"
    }

  return (
    <div>
        <h4>Name : {product.name}</h4>
        <h4>Price : ${product.price}</h4>
        <h4>Availability : {product.availability}</h4>
    </div>
  )
}

export default ProductInfo