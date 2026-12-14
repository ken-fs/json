import WikiArticle from "@/components/WikiArticle";
import { CONTENT, META } from "@/lib/wiki/json-comments";
import { wikiMetadata } from "@/lib/wikiMeta";

const meta = {
  ...META.es,
  title: 'Comentarios en JSON: qué hacer si // da error',
  socialTitle: 'Comentarios en JSON: qué hacer si // da error',
  description: 'JSON no admite comentarios. Aprende a quitar una nota sin romper una URL y a guardar una explicación fuera del archivo.',
  modifiedTime: '2026-12-14',
};

const content = {
  ...CONTENT.es,
  heading: meta.title,
  standfirst: 'No puedes poner comentarios en JSON estándar. Ni `//` ni `/* ... */` sirven para comentar una línea. Si necesitas dejar una nota, guárdala en un archivo aparte.',
  sections: CONTENT.es.sections.map(section => section.id === 'short-answer' ? {
    ...section,
    heading: 'Cómo quitar un comentario en JSON sin romper una URL',
    body: [
      'Borra solo el texto desde el segundo `//` hasta el final de la línea. El primero forma parte de la dirección porque está entre comillas.',
    ],
    sample: {
      inputLabel: 'Con comentario (no válido)',
      input: `{\n  "url": "https://example.org", // sitio de prueba\n  "activo": true\n}`,
      outputLabel: 'JSON válido',
      output: `{\n  "url": "https://example.org",\n  "activo": true\n}`,
      note: 'Conserva la coma después de la URL: separa los dos campos. Si también quitas el campo activo, elimina esa coma.',
    },
  } : section),
};

export const metadata = wikiMetadata(meta);

export default function Page() {
  return <WikiArticle meta={meta} content={content} />;
}
