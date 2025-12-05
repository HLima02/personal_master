import React from 'react'
import Image from "next/image";
import './style.css'

export default function HeroBanner() {
  return (
    <section className='g_container'>
      <div className='main_banner'>
        <div className='main_banner_content'>
          <h1>Domine seu potencial<br/>
          Acelere seu crescimento.</h1>

          <p>Mentoria  Personal Master para profissionais que querem clareza, foco e evolução real</p>
        </div>
      </div>
    </section>
  )
}
