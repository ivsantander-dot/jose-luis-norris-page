import { Download } from 'lucide-react';

import './Reglamento.css';

function Reglamento() {

  const pdfUrl =
    `${import.meta.env.BASE_URL}documentos/reglamento.pdf`;

  return (
    <main className="reglamento-section">

      <div className="reglamento-container">

        {/* ENCABEZADO */}

        <div className="reglamento-header">

          <h1>Reglamento de convivencia</h1>

          <div className="reglamento-linea"></div>
        </div>

        {/* VISOR PDF */}

        <div className="reglamento-visor">

          <iframe
            src={pdfUrl}
            title="Reglamento de convivencia escolar"
            className="reglamento-pdf"
          />

        </div>

        {/* BOTÓN DE DESCARGA */}

        <div className="reglamento-acciones">

          <a
            href={pdfUrl}
            download="Reglamento-Convivencia-Colegio-Jose-Luis-Norris.pdf"
            className="reglamento-descargar"
          >
            <Download size={20} />
            Descargar PDF
          </a>

        </div>

      </div>

    </main>
  );
}

export default Reglamento;