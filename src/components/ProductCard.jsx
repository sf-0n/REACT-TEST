import React from 'react'

function ProductCard({ id ,name, price, stock, onDelete }) {

  return (
    <div className='productCard'>
        <div className='productCard1'>
            <h3> {name} </h3>
            <p> Prix : {price} $ </p>
            <p> Stock : {stock} </p>
        </div>
        <div className='productCard2'>
            <button style={{ backgroundColor: "#141414", color: "#ddddddc5" }}>Modifier</button>
            <button style={{ backgroundColor: "red", color: "white" }} onClick={() => onDelete(id)} >Supprimer</button>
        </div>
    </div>
  )
}

export default ProductCard