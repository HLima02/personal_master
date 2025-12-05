import React from 'react'
import './style.css'
import { url } from 'inspector'
// type TransformGrowCardProp = {
//   title: string,
//   description: string,
//   image: string
// }

export default function TransformGrowCard({ item }:any) {
  return (
    <div className='tranform_grow_card'
    style={{
      backgroundImage: `url(${item.image})`,
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover'
    }}
    data-title={item.title}
    data-desc={item.description}>
      <h4>{item.title}</h4>
      <p>{item.description}</p>
    </div>
  )
}
