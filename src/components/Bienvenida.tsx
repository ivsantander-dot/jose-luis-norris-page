import './Bienvenida.css';

function Bienvenida() {
  return (
    <section className="bienvenida-section">

      <div className="bienvenida-container">

        {/* TÍTULO */}

        <h2>
          Bienvenidos al Colegio José Luis Norris
        </h2>

        {/* LÍNEA DECORATIVA */}

        <div className="bienvenida-linea"></div>

        {/* PÁRRAFO DE BIENVENIDA */}

        <p>
          En el Colegio José Luis Norris creemos en una
          educación integral, basada en el respeto, la
          responsabilidad y el compromiso. Trabajamos
          junto a nuestras familias para acompañar a
          cada estudiante en su aprendizaje y desarrollo
          personal.
        </p>

      </div>

    </section>
  );
}

export default Bienvenida;