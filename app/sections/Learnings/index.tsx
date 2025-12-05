'use client'
import React, { useState } from 'react'
import './style.css'
import { learnings } from '@/contants/learningsItems'

export default function Learnings() {
  const [activeImage, setctiveImage] = useState(learnings[0].image)
  console.log(activeImage)

  return (
    <section className='g_container learnings'>
      <div className='learnings_section d_flex_row'>
        <div className='lernings_section_left'>
          <h4>Você vai aprender sobre...</h4>
          <div>
            {learnings.map((item, index) => (
              <div 
              key={index} 
              onMouseEnter={() => setctiveImage(item.image)}
              className='learning_item_title'>
                {item.title}
              </div>
            ))}
          </div>
        </div>
        <div className='lernings_section_right'>
          <img
            src={activeImage}
            alt="preview"
          />
        </div>
      </div>
    </section>
  )
}
