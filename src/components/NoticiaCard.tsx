import { Link } from 'react-router-dom';
import { CalendarDays, ArrowRight } from 'lucide-react';

import type { Noticia } from '../data/noticias';
import { formatearFecha } from '../data/noticias';

import './NoticiasSection.css';

interface NoticiaCardProps {
  noticia: Noticia;
}

function NoticiaCard({ noticia }: NoticiaCardProps) {
  return (
    <article className="noticia-card">

      <Link
        to={`/noticias/${noticia.id}`}
        className="noticia-card-link"
      >

        {/* IMAGEN */}

        <div className="noticia-card-imagen">
          <img
            src={noticia.imagen}
            alt={noticia.titulo}
            loading="lazy"
          />
        </div>

        {/* CONTENIDO */}

        <div className="noticia-card-contenido">

          {/* FECHA */}

          <div className="noticia-fecha">
            <CalendarDays size={16} />

            <time dateTime={noticia.fecha}>
              {formatearFecha(noticia.fecha)}
            </time>
          </div>

          {/* TÍTULO */}

          <h3>{noticia.titulo}</h3>

          {/* RESUMEN */}

          <p>{noticia.resumen}</p>

          {/* LEER MÁS */}

          <span className="noticia-leer-mas">
            Leer más
            <ArrowRight size={18} />
          </span>

        </div>

      </Link>

    </article>
  );
}

export default NoticiaCard;