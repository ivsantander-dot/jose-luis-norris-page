import imagen1 from '../assets/hero/05.webp';
import imagen2 from '../assets/hero/04.webp';
import imagen3 from '../assets/hero/02.webp';
import imagen4 from '../assets/hero/03.webp';

export interface Noticia {
  id: number;
  titulo: string;
  resumen: string;
  contenido: string;
  fecha: string;
  imagen: string;
}

export const noticias: Noticia[] = [
  {
    id: 1,
    titulo: 'Noticia ejemplo 1',
    resumen:
      'Nuestros estudiantes presentaron sus proyectos de investigación y experimentación científica.',

    contenido: `
      El Colegio José Luis Norris realizó una jornada
      dedicada a la ciencia y la innovación, donde los
      estudiantes pudieron presentar sus proyectos.

      Durante la actividad, los alumnos demostraron sus
      conocimientos mediante experimentos y exposiciones.

      Agradecemos la participación de toda nuestra
      comunidad educativa.
    `,

    fecha: '2026-12-15',
    imagen: imagen1
  },

  {
    id: 2,
    titulo: 'Noticia ejemplo 2',
    resumen:
      'Una jornada llena de deporte, compañerismo y actividades recreativas para nuestros estudiantes.',

    contenido: `
      Nuestra comunidad educativa participó en una jornada
      deportiva orientada a promover la actividad física
      y los hábitos de vida saludable.

      Los estudiantes participaron en distintas disciplinas
      deportivas, fomentando el respeto y el trabajo
      en equipo.
    `,

    fecha: '2026-12-10',
    imagen: imagen2
  },

  {
    id: 3,
    titulo: 'Noticia ejemplo 3',
    resumen:
      'Celebramos los logros y el esfuerzo de nuestros estudiantes durante el año académico.',

    contenido: `
      Con gran entusiasmo celebramos el cierre del año
      escolar junto a estudiantes, docentes y apoderados.

      Durante la ceremonia se reconoció el esfuerzo,
      compromiso y dedicación de nuestros alumnos.
    `,

    fecha: '2026-12-05',
    imagen: imagen3
  },
  {
    id: 4,
    titulo: 'Noticia ejemplo 4',
    resumen:
      'Los alumnos generacion 26 se graduan',

    contenido: `
      Pasaron todos de curso
    `,

    fecha: '2026-12-22',
    imagen: imagen4
  }
];

/* Ordenar noticias desde la más reciente */

export const noticiasOrdenadas = [...noticias].sort(
  (a, b) => b.fecha.localeCompare(a.fecha)
);

/* Formatear fechas en español */

export const formatearFecha = (fecha: string) => {
  return new Date(`${fecha}T12:00:00`).toLocaleDateString(
    'es-CL',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
  );
};