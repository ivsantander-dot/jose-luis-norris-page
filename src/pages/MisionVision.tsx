import { Quote } from 'lucide-react';

import './MisionVision.css';

function MisionVision() {
  return (
    <main className="mision-section">

      <div className="mision-container">

        {/* ENCABEZADO */}

        <div className="mision-header">

          <h1>Misión y Visión</h1>

          <div className="mision-linea"></div>

        </div>

        {/* CONTENIDO PRINCIPAL */}

        <article className="mision-card">

          {/* COMILLAS DECORATIVAS */}

          <Quote
            size={45}
            className="mision-icono"
            aria-hidden="true"
          />

          {/* MISIÓN Y VISIÓN */}

          <blockquote className="mision-contenido">

            <p>
              Somos una Comunidad Educativa
              Científico-Humanista, que forma estudiantes
              con competencias, habilidades y actitudes
              que les permitan insertarse en la educación
              superior, demostrando respeto en todas sus
              dimensiones con el propósito de formarse
              como un ser integral.
            </p>

            <p>
              Procurando un ambiente armónico y de sana
              convivencia escolar, formadores de alumnos
              interesados de su propio aprendizaje y
              preocupados de adquirir una educación de
              calidad para su desarrollo personal,
              entregando las herramientas necesarias
              para el desempeño de su vida futura.
            </p>

          </blockquote>

          {/* FIRMA INSTITUCIONAL */}

          <div className="mision-firma">

            <span>Colegio José Luis Norris</span>

          </div>

        </article>

      </div>

    </main>
  );
}

export default MisionVision;