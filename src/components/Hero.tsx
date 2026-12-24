import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

import './Hero.css';

/* Importar automáticamente las fotografías */

const files = import.meta.glob<string>(
  '../assets/hero/*.{webp,jpg,jpeg,png,avif}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const photos = Object.keys(files)
  .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
  .map(path => files[path]);

/* Tiempo entre fotografías */

const delay = 6000;

function Hero() {
  const [current, setCurrent] = useState(0);

  /* Cambio automático de fotografías */

  useEffect(() => {
    if (photos.length <= 1) return;

    const timer = window.setTimeout(() => {
      setCurrent(index => (index + 1) % photos.length);
    }, delay);

    return () => window.clearTimeout(timer);

  }, [current]);

  /* Seleccionar fotografía manualmente */

  const selectPhoto = (index: number) => {
    if (photos.length <= 1) return;

    setCurrent((index + photos.length) % photos.length);
  };

  /* Fotografía siguiente */

  const nextPhoto = () => {
    selectPhoto(current + 1);
  };

  /* Fotografía anterior */

  const previousPhoto = () => {
    selectPhoto(current - 1);
  };

  return (
    <section
      className="norris-hero"
      aria-label="Portada del colegio"
      aria-roledescription="carrusel"

      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          previousPhoto();
        }

        if (event.key === 'ArrowRight') {
          nextPhoto();
        }
      }}
    >

      {/* FOTOGRAFÍAS DEL CARRUSEL */}

      {photos.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`norris-photo ${
            current === index ? 'is-current' : ''
          }`}
          decoding="async"
        />
      ))}

      {/* CONTENIDO PRINCIPAL */}

      <div className="norris-heading">

        <h1>Colegio José Luis Norris</h1>
        <p>Donde hay buena educación, no hay distinción de clases</p>

      </div>

      {/* CONTROLES DEL CARRUSEL */}

      {photos.length > 1 && (
        <>

          {/* FLECHA IZQUIERDA */}

          <button
            type="button"
            className="norris-prev"
            aria-label="Foto anterior"
            onClick={previousPhoto}
          >
            <ChevronLeft size={28} />
          </button>

          {/* FLECHA DERECHA */}

          <button
            type="button"
            className="norris-next"
            aria-label="Foto siguiente"
            onClick={nextPhoto}
          >
            <ChevronRight size={28} />
          </button>

        </>
      )}

    </section>
  );
}

export default Hero;