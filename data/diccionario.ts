// De aca nos aseguramos que saldran todas las palabras con su traduccion, exportando el diccionario y su interfaz
export interface Palabra {
  es: string;
  en: string;
}

// Exportamos nuestro arreglo usando ese contrato
export const diccionario: Palabra[] = [
  { es: "Casa", en: "House" },
  { es: "Perro", en: "Dog" },
  { es: "Comida", en: "Food" },
  { es: "Escuela", en: "School" },
  { es: "Computadora", en: "Computer" },
  { es: "Desarrollo", en: "Development" },
  { es: "Teclado", en: "Keyboard" },
  { es: "Pantalla", en: "Screen" },
  { es: "Amigo", en: "Friend" },
  { es: "Trabajo", en: "Work" }
];