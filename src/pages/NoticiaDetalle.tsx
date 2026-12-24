import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays } from 'lucide-react';

import { noticias, formatearFecha } from '../data/noticias';

import './NoticiaDetalle.css';

function NoticiaDetalle() {

  const { id } = useParams();

  const noticia = noticias.find(
    (item) => item.id === Number(id)
  );

  /* Volver al inicio al abrir una noticia */

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  /* Noticia inexistente */

  if (!noticia) {
    return (
      <main className="detalle-container">

        <h1>Noticia no encontrada</h1>

        <Link to="/noticias">
          Volver a noticias
        </Link>

      </main>
    );
  }

  return (
    <main className="detalle-section">

      <article className="detalle-container">

        {/* VOLVER */}

        <Link
          to="/noticias"
          className="detalle-volver"
        >
          <ArrowLeft size={18} />
          Volver a noticias
        </Link>

        {/* FECHA */}

        <div className="detalle-fecha">

          <CalendarDays size={18} />

          <time dateTime={noticia.fecha}>
            {formatearFecha(noticia.fecha)}
          </time>

        </div>

        {/* TÍTULO */}

        <h1>{noticia.titulo}</h1>

        <div className="detalle-linea"></div>

        {/* IMAGEN */}

        <img
          src={noticia.imagen}
          alt={noticia.titulo}
          className="detalle-imagen"
        />

        {/* CONTENIDO */}

        <div className="detalle-contenido">

          {noticia.contenido
            .trim()
            .split(/\n\s*\n/)
            .map((parrafo, index) => (
              <p key={index}>
                {parrafo.trim()}
              </p>
            ))}

        </div>

      </article>

    </main>
  );
}

export default NoticiaDetalle;