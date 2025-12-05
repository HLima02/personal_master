'use client'
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import './style.css'

export default function VideoBanners() {
  return (
    <section className='video_banners'>
      <div className='b_container video_banners_container'>  
        <div className='video_banners_carosel'>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            pagination={{ clickable: true }}
            navigation={true}
            slidesPerView={4}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              480: {
                slidesPerView: 2,
              },
              640: {
                slidesPerView: 3,
              },
              768: {
                slidesPerView: 3.5,
              }
            }}
          >
            <SwiperSlide className='card'>
              <video muted loop autoPlay src="/videos/vid_01.mp4" />
            </SwiperSlide >
            <SwiperSlide className='card'>
              <video  muted loop autoPlay src="/videos/vid_02.mp4" />
            </SwiperSlide>
            <SwiperSlide className='card'>
              <video  muted loop autoPlay src="/videos/vid_03.mp4" />
            </SwiperSlide>
            <SwiperSlide className='card'>
              <video muted loop autoPlay src="/videos/vid_04.mp4" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  )
}
