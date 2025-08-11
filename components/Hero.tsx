import Image from "next/image";
import heroImage1 from '@/public/img/Image-1.png';
import heroImage2 from '@/public/img/Image-2.png';
import heroImage3 from '@/public/img/Image-3.png';


export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center gap-4 w-full h-screen overflow-hidden">

    <div className=" w-full h-full z-4">
      <Image
        src={heroImage1}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="top"
        priority
        placeholder="blur"
      />
       
    </div>

    <h1 className="text-8xl text-blue-50 uppercase absolute top-27 z-5 hover:z-9 cursor-pointer font-bold">the unknown</h1>

    <div className="w-[500px] h-[500px] ml-12 absolute z-8">
      <Image
        src={heroImage2}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="center"
        priority
        placeholder="blur"
      />
    </div>

    <div className=" w-full h-[58vh] absolute bottom-0 z-9">
      <Image
        src={heroImage3}
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        objectPosition="top"
        priority
        placeholder="blur"
      />
    </div>
    </section>
  );
}

