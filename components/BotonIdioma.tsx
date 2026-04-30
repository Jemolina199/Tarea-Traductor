'use client';

// Las Props son las instrucciones o parametros que son las que pide el componente para funcionar, OJO a esto
interface BotonIdiomaProps {
  texto: string;
  alHacerClic: () => void;  //este es la funcion que el padre le va a pasar para que se ejecute cuando se haga clic en el boton
}

export default function BotonIdioma({ texto, alHacerClic }: BotonIdiomaProps) {
  return (
    <button 
      onClick={alHacerClic} 
      className="m-2 p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-semibold shadow-sm"
    >
      {texto}
    </button>
  );
}