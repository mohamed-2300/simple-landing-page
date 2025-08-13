"use client";

import Image from 'next/image'
import heroImage1 from '@/public/img/Image-4.png';
import heroImage2 from '@/public/img/Image-5.png';
import React from 'react';
import { useEffect } from 'react';
import gsap from 'gsap';

const About = () => {
  useEffect(() => {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "top top+=2",
        toggleActions: "play none none none"
      }
    });

    heroTl.to(".par, .img-2, .tit",
      {
        opacity: 1,
        y: 0,
        duration: 1
      }, 0
    ).to(".cover-2",
      {
        scale: 1.2,
        duration: 5,
        yoyo: true,
        repeat: -1,
      }, 0
    );
  }, []);
  
  return (
    <section className="about relative flex flex-col items-center justify-center gap-4 w-full h-screen overflow-hidden">

    <div className='cover-2'>
      <Image
        src={heroImage1}
        alt="About Background"
      />
      
    </div>

    <div className="par opacity-0 translate-y-[100px] w-[25%] absolute text-blue-50 top-45 left-40 ">
    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Pariatur debitis, voluptate, mollitia optio expedita iusto ipsa dolor, fugit dignissimos quasi voluptatum atque modi laboriosam quam dolore non nobis sunt laborum.</p>
    </div>

 

    <h1 className='tit opacity-0 translate-y-[100px] w-[25%] text-8xl absolute bottom-30 right-40 font-bold text-blue-50'>
        Into the unseen
    </h1>

    
    <div className="img-2 opacity-0 translate-y-[100px] w-full h-[95vh] absolute bottom-0 z-9">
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

export default About