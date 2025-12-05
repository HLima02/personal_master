'use client'
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import './style.css'

export default function Avaliation() {
  return (
    <section className='avaliation'>
      <div className='b_container avaliation_container'>
        <div className='avaliation_left'>
          <img src='/images/selo.png' alt='' />

          <h4>
            Histórias de Sucesso: Veja o que nossos alunos alcançaram
          </h4>

          <p>A mentoria Personal Master já impactou avida de muitos personal trainers. Eles não apenas aprenderam a aplicar estratégiaseficazes, mas também alcançaramresultados transformadores na carreira. Confira alguns exemplos:</p>
        </div>
        <div className='avaliation_right'>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            pagination={{ clickable: true }}
            navigation={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 1.5,
              },
              768: {
                slidesPerView: 2,
              }
            }}
            className="stepsSwiper"
          >
            <SwiperSlide>
              <img src="/images/aval_01.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/images/aval_01.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/images/aval_01.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/images/aval_01.jpg" />
            </SwiperSlide>
            

            {/* {stepsContent.map((item) => (
              <SwiperSlide key={item.id}>
                <StepsCardComponent
                  numberLabel={item.numberLabel}
                  title={item.title}
                  text={item.text}
                  image={item.image}
                />
              </SwiperSlide>
            ))} */}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
