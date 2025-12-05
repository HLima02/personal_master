import React from 'react'
import Image from "next/image";
import './style.css'

export default function Mentoring() {
  return (
    <section className='g_container'>
      <div className='mentoring_banner'>
        <div className='mentoring_img'>
          <img src="/images/frame_3.png" alt=''/>
        </div>
        <div className='mentoring_banner_content'>
          <h3>A Mentoria  Personal Master</h3>
          <p>Um programa desenhado para desbloquear seu potencial, oferencendo clareza, ferramentas praticas e um plano de ação personalizado para seu crescimento acelerado.</p>
          <div className='p_list'>
            <p >
              <img src="/images/check.png" alt='' className='logo_icon'/>
              Diagnóstico completo dos seus desafios e oportunidades.
            </p>

            <p >
              <img src="/images/check.png" alt='' className='logo_icon'/>
              Plano de ação 100% personalizado e focado em resultados.
            </p>

            <p >
              <img src="/images/check.png" alt='' className='logo_icon'/>
              Acompanhamento contínuo para garantir sua evolução.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
