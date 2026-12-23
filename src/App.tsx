import { HashRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Noticias from './pages/Noticias';
import MisionVision from './pages/MisionVision';
import Infraestructura from './pages/Infraestructura';
import SellosEducativos from './pages/SellosEducativos';
import Reglamento from './pages/Reglamento';
import Contacto from './pages/Contacto';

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
      </Routes>
    </HashRouter>
  );
}

export default App;