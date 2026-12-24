import Hero from '../components/Hero';
import Bienvenida from '../components/Bienvenida';
import NoticiasSection from '../components/NoticiasSection';

function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <Hero />
      
      {/* BIENVENIDA */}
      <Bienvenida />
      
      {/* ÚLTIMAS NOTICIAS */}
      <NoticiasSection />

    </main>
  );
}

export default Home;