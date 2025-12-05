'use client'
import React, { useState } from 'react'
import './style.css'
import { transformation } from '@/contants/tranformationItems'
import TransformGrowCard from '@/app/components/TranformGrowCard'

export default function Transformation() {

  return (
    <section className='g_container tranformation'>
      <div className='d_flex_col tranformation_section'>
        <h2>Uma transformação real  para sua carreira e vida</h2>
        <p>Alcance resultados que você nunca imaginou  serem possíveis</p>

        <div className='grow_section'>
          {
            transformation.map((item, index) => (
              <TransformGrowCard key={index} item={item} />
            ))
          }
        </div>
      </div>
    </section>
  )
}
