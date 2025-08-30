import React from 'react';
import Link from 'next/link';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="relative h-[60vh] md:h-screen bg-cover bg-center flex items-center justify-center p-4" style={{ backgroundImage: "url('https://placehold.co/1920x1080/437D97/FFFFFF?text=Mountains+and+Clouds')" }}>
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative text-center text-white z-10 p-6">
        <h1 className="text-2xl md:text-3xl font-extrabold mb-4 uppercase tracking-widest">
          HIEWA STAYS & TRAILS
        </h1>
        <p className="text-4xl md:text-6xl font-bold mb-6">
          Hidden Paradise in <br /> Eastern Ghats
        </p>
        <Link href="/stays">
          <Button
            size="lg"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-800 transition-colors"
          >
            BOOK NOW
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
