import Image from 'next/image'
import heroImage1 from '@/public/img/Image-9.png';
import heroImage2 from '@/public/img/Image-8.png';
import React from 'react';
import { useEffect } from 'react';
import gsap from 'gsap';

const Footer = () => {
  

    useEffect(() => {
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#footer",
            start: "top top+=2",
            toggleActions: "play none none none"
          }
        });
    
        heroTl.to(".tit-2",
          {
            opacity: 1,
            y: 0,
            duration: 1
          }, 0
        ).to(".img-5",
          {
            x:100,
            y:10,
            duration: 10,
            yoyo: true,
            repeat: -1,
          }, 0
        );
      }, []);

  return (
    <section id='footer' className="relative flex flex-col items-center justify-center gap-4 w-full h-screen overflow-hidden">

    <div className="h-screen w-screen">
      <Image
        src={heroImage1}
        alt="Footer Background"
      />
      
    </div>
    <div className='flex flex-col items-center justify-center gap-4 absolute top-45'>

    <h1 className="w-[60%] tit-2 opacity-0 translate-y-[100px] text-center text-8xl text-blue-50 cursor-pointer font-bold">Into the mystery</h1>

    <p className="w-[25%] text-blue-50 text-center cursor-pointer">Lorem ipsum dolor, sit amet consectetur adipisicing elit, magnam soluta necessitatibus hic a assumenda.</p>

    <p className='text-blue-50 mt-14 text-center cursor-pointer'>Made by Mohamed</p>
</div>

    <div className="img-5 w-full h-[92vh] absolute bottom-0 -right-12 z-9">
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

export default Footer