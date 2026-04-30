'use client'; 

import { useState, useEffect } from 'react';
import BotonIdioma from '../components/BotonIdioma';
import { diccionario } from '../data/diccionario';

export default function App() {
   const [idiomaActual, setIdiomaActual] = useState<'es' | 'en'>('es');
    
  const [listaMostrada, setListaMostrada] = useState<string[]>([]);

    useEffect(() => {
     const nuevasPalabras = diccionario.map((elemento) => elemento[idiomaActual]);
    
     setListaMostrada(nuevasPalabras);

  }, [idiomaActual]); 

  return (
    <main className="p-10 font-sans min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-blue-900">Mi Traductor Dinámico</h1>
      
      <div className="mb-8">
        <BotonIdioma 
          texto="Cambiar a Español" 
          alHacerClic={() => setIdiomaActual('es')} 
        />
        <BotonIdioma 
          texto="Cambiar a Inglés" 
          alHacerClic={() => setIdiomaActual('en')} 
        />
      </div>

      <ul className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-3">
        {listaMostrada.map((palabra, indice) => (
          <li 
            key={indice} 
            className="text-lg border-b border-gray-100 pb-2 last:border-b-0 last:pb-0 text-center"
          >
            {palabra}
          </li>
        ))}
      </ul>
    </main>
  );
}