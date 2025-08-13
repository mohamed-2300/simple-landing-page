"use client"

import Image from "next/image";
import heroImage1 from '@/public/img/Image-1.png';
import heroImage2 from '@/public/img/Image-2.png';
import heroImage3 from '@/public/img/Image-3.png';
import { useEffect } from 'react';
import gsap from 'gsap';


export default function Hero() {

  useEffect(() => {
    const heroTl = gsap.timeline();

    heroTl.to(".txt-1, .img-3",
      {
        opacity: 1,
        y:0,
        duration: 1
      },0
    ).to(".moon",
      {
        opacity: 1,
        duration: 1
      },0
    ).to(".cover, .moon",
      {
        scale: 1.2,
        duration: 5,
        yoyo: true,
        repeat: -1,
      },0
    )
  }, [])

  

  return (
    <section className="relative flex flex-col items-center justify-center gap-4 w-full h-screen overflow-hidden">

    <div className="cover w-full h-full z-4">
      <Image
        src={heroImage1}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="top"
        priority
      />
       
    </div>

    <h1 className="txt-1 opacity-0 translate-y-[100px] text-8xl text-blue-50 uppercase absolute top-27 z-5 hover:z-9 cursor-pointer font-bold">the unknown</h1>

    <div className="moon w-[500px] h-[500px] opacity-0 ml-12 absolute z-8">
      <Image
        src={heroImage2}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="center"
        priority
      />
    </div>

    <div className="img-3 opacity-0 translate-y-[100px] w-full h-[58vh] absolute bottom-0 z-9">
      <Image
        src={heroImage3}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="top"
        priority
      />
    </div>
    </section>
  );
}

