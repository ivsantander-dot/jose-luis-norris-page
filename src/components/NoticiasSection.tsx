import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import NoticiaCard from './NoticiaCard';
import { noticiasOrdenadas } from '../data/noticias';

import './NoticiasSection.css';

function NoticiasSection() {

  const ultimasNoticias = noticiasOrdenadas.slice(0, 3);

  return (
    <section className="noticias-section">

      <div className="noticias-container">

        {/* ENCABEZADO */}

        <div className="noticias-header">

          <h2>Últimas noticias</h2>

          <div className="noticias-linea"></div>

        </div>

        {/* TARJETAS */}

        <div className="noticias-grid">

          {ultimasNoticias.map((noticia) => (
            <NoticiaCard
              key={noticia.id}
              noticia={noticia}
            />
          ))}

        </div>

        {/* BOTÓN VER TODAS */}

        <div className="noticias-footer">

          <Link
            to="/noticias"
            className="noticias-button"
          >
            Ver todas las noticias
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default NoticiasSection;