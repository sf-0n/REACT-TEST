import React from 'react'

export default function Card({name, price, qteEnStock}) {

  let text,coleur;

  if (qteEnStock === 0) {
    text = "Stock Unvailable";
    coleur = "red";
  } else if (qteEnStock < 5) {
    text = "il reste quulque pieces";
    coleur = "orange";
  } else {
    text = "En Stock";
    coleur = "green";    
  }

  return (
    <div className='myCard'>
        <h2>{name}</h2>
        <h2>{price} $</h2>
        <h3 style={{ color: coleur}}>{text}</h3>
    </div>
  )
}