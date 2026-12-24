import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Page from "@/components/Page";
import Picker from "@/components/Picker";
import Skills from "@/components/Skills";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to my projects
      </a>
      <main id="top">
        <Hero />
        <div className="hero-end" />
        <Work />
        <Experience />
        <Skills />
        {/* links to #contact come here: the footer itself lies under the page, so
            the browser takes it to be on screen already and would not move */}
        <div className="page-end" id="contact" />
      </main>
      <Footer />
      <Nav />
      <Picker />
      <Page />
    </>
  );
}
