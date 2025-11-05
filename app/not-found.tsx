'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function NotFound() {
  const [isAnimated, setIsAnimated] = useState(false);
  
  useEffect(() => {
    setIsAnimated(true);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col items-center justify-center text-center px-6 py-24 max-w-3xl">
        <h1 className={`text-8xl font-bold text-gradient text-shadow mb-6 ${isAnimated ? 'text-float' : ''}`}>
          404
        </h1>
        <h2 className="text-4xl font-bold text-primary-red dark:text-primary-yellow mb-8">
          Página no encontrada
        </h2>
        <p className="text-xl text-primary-black dark:text-primary-gold mb-10">
          Esta página está próxima a crearse o no existe en nuestro sitio.
        </p>
        <div className="w-full max-w-md h-2 bg-gradient-to-r from-primary-red via-primary-yellow to-primary-ochre rounded-full mb-10"></div>
        <Link 
          href="/" 
          className="px-8 py-3 bg-gradient-to-r from-primary-red to-primary-ochre text-primary-white font-bold rounded-lg hover:opacity-90 transition-all transform hover:scale-105"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}