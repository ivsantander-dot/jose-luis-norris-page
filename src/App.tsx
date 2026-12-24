import { HashRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import MisionVision from './pages/MisionVision';
import Infraestructura from './pages/Infraestructura';
import SellosEducativos from './pages/SellosEducativos';
import Reglamento from './pages/Reglamento';
import Contacto from './pages/Contacto';
import Noticias from './pages/Noticias';
import NoticiaDetalle from './pages/NoticiaDetalle';

function App() {
  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/mision-vision" element={<MisionVision />} />
        <Route path="/infraestructura" element={<Infraestructura />} />
        <Route path="/sellos-educativos" element={<SellosEducativos />} />
        <Route path="/reglamento" element={<Reglamento />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/noticias" element={<Noticias />} />

        <Route
          path="/noticias/:id"
          element={<NoticiaDetalle />}
        />
      </Routes>
    </HashRouter>
  );
}

export default App;