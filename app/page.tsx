import Hero from "./sections/Hero";
import LatestDrop from "./sections/LatestDrop";
import About from "./sections/About";
import Connect from "./sections/Connect";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Hero />
      <LatestDrop />
      <About />
      <Connect />
      <Footer />
    </main>
  );
}
