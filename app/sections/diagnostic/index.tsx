import React from 'react'
import './style.css'
import { diagnostic } from '@/contants/diagnostics'


export default function Diagnostic() {
  return (
    <section className='d_flex_row'>
      <div className='diagnostic_content'>
        <h2>Seu caminho para o sucesso em 4 passos</h2>

        <div className='diagnostic_card_section'>
          {
            diagnostic.map(item => (
              <div key={item.id} className='card'>
                <div className='number'>{item.id}</div>
                <h4>{item.title}</h4>
                <p>{item.content}</p>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}
