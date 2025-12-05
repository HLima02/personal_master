import React from 'react'
import './style.css'

type PresentationCard = {
  text: string
}

export default function PresentationCard({ text }:PresentationCard) {
  return (
    <div className='presentation_card d_flex_row'>
      <img className='check' src="/images/check.png" alt='ícone check' /> 
      <div>
        <p>{ text }</p>
      </div>
    </div>
  )
}
