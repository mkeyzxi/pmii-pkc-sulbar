import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import EmergencyHub from './components/EmergencyHub';
import News from './components/News';
// import Team from './components/Team';
import Footer from './components/Footer';
import InstagramCTA from './components/InstagramCTA';
import Gallery from './components/Gallery';
import Leadership from './components/Leadership';
// import Team from './components/Team';

export default function App() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <About />
      <EmergencyHub />
      <News />
      {/* <Team /> */}
      <Gallery />
      <InstagramCTA />
      <Leadership />
      <Footer />
    </main>
  );
}
