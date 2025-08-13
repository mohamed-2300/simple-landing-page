"use client";

import Image from 'next/image'
import heroImage1 from '@/public/img/Image-6.png';
import heroImage2 from '@/public/img/Image-7.png';
import React from 'react';
import { useEffect } from 'react';
import gsap from 'gsap';

const Explore = () => {
  useEffect(() => {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#explore",
          start: "top top+=2",
          toggleActions: "play none none none"
        }
      });
  
      heroTl.to(".par-1, .img-4, .tit-1",
        {
          opacity: 1,
          y: 0,
          duration: 1
        }, 0
      ).to(".cover-3",
        {
          scale: 1.2,
          duration: 5,
          yoyo: true,
          repeat: -1,
        }, 0
      );
    }, []);

  return (
    <section id='explore' className="relative flex flex-col items-center justify-center gap-4 w-full h-screen overflow-hidden">

    <div className="h-screen cover-3 w-screen">
      <Image
        src={heroImage1}
        alt="Explore Background"
      />
      
    </div>

    <h1 className='tit-1 w-[28%] opacity-0 translate-y-[100px] absolute text-blue-50 top-64 left-40 text-7xl font-bold'>
        Explore the unfamiliar
    </h1>

    <div className="par-1 w-[18%] opacity-0 translate-y-[100px] absolute text-blue-50 bottom-54 right-40 text-right">
    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Pariatur debitis, voluptate, mollitia optio voluptate, mollitia optio.</p>
    <p className='mt-2'>Pariatur debitis, voluptate.</p>
    </div>

    

    
    <div className="img-4 opacity-0 translate-y-[100px] w-full h-[33vh] absolute bottom-0 z-9">
      <Image
        src={heroImage2}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="top"
        priority
        placeholder="blur"
      />
    </div>
        
    </section>
  )
}

export default Explore