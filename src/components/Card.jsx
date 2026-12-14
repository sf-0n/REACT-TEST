import React from 'react'

export default function Card({name, price, enStock, qteEnStock}) {
  return (
    <div className='myCard'>
        <h2>{name}</h2>
        <h2>{price} $</h2>
        <h3>{enStock ? qteEnStock+" En Stock" : "Stock Unavailable"}</h3>
    </div>
  )
}