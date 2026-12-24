import NoticiaCard from '../components/NoticiaCard';
import { noticiasOrdenadas } from '../data/noticias';

import '../components/NoticiasSection.css';

function Noticias() {
  return (
    <main className="noticias-section">

      <div className="noticias-container">

        <div className="noticias-header">

          <span>ACTUALIDAD ESCOLAR</span>

          <h1>Noticias</h1>

          <div className="noticias-linea"></div>

        </div>

        <div className="noticias-grid">

          {noticiasOrdenadas.map((noticia) => (
            <NoticiaCard
              key={noticia.id}
              noticia={noticia}
            />
          ))}

        </div>

      </div>

    </main>
  );
}

export default Noticias;