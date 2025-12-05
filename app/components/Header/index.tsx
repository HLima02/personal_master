import React from 'react'
import './style.css'

export default function Header() {
  return (
    <header className='d_flex_row '>
      <div className='header_content'>
        <div>
          <img className='header_content_logo' src="/images/logo.png" alt='Lê-se: Personal Master' />
        </div>

        <div className='header_content_btn_area'>
          <button>Saber mais</button>
        </div>
      </div>
    </header>
  )
}
