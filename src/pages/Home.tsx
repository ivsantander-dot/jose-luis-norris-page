import Hero from '../components/Hero';
import NoticiasSection from '../components/NoticiasSection';

function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <Hero />

      {/* ÚLTIMAS NOTICIAS */}
      <NoticiasSection />

    </main>
  );
}

export default Home;