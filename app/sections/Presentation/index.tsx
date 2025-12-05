import React from 'react'
import './style.css'
import { presentationList } from '@/contants/presentationList'
import PresentationCard from '@/app/components/PresentationCard'

export default function Presentation() {
  return (
    <section className='d_flex_row'>
      <div className='presentation_content'>
        <h2>Você sente que poderia estar muito mais <span className='br'><br/></span>
        longe, mas algo sempre te trava? </h2>

        <div className='presentation_card_section'>
          {presentationList.map((item) => (
            <PresentationCard key={item.id} text={item.content} />
          ))}
        </div>
      </div>
    </section>
  )
}
