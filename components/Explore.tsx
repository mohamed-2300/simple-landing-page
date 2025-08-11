import Image from 'next/image'
import heroImage1 from '@/public/img/Image-6.png';
import heroImage2 from '@/public/img/Image-7.png';
import React from 'react'

const Explore = () => {
  return (
    <section className="relative flex flex-col items-center justify-center gap-4 w-full h-screen overflow-hidden">

    <div className="h-screen w-screen">
      <Image
        src={heroImage1}
        alt="Explore Background"
      />
      
    </div>

    <h1 className='w-[28%] absolute text-blue-50 top-64 left-40 text-7xl font-bold'>
        Explore the unfamiliar
    </h1>

    <div className="w-[18%] absolute text-blue-50 bottom-54 right-40 text-right">
    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Pariatur debitis, voluptate, mollitia optio voluptate, mollitia optio.</p>
    <p className='mt-2'>Pariatur debitis, voluptate.</p>
    </div>

    

    
    <div className=" w-full h-[33vh] absolute bottom-0 z-9">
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