import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import showcaseImage from "../../assets/images/Imagem do Hero 1.png";
import showcaseImageTwo from "../../assets/images/Imagem do Hero 2.png";
import "./Hero.css";

const phrases = [
  "move negócios.",
  "conectam ideias.",
  "abrem caminhos.",
  "criam futuro.",
];

function HeroCarousel() {
  const images = [
    showcaseImage,
    showcaseImageTwo,
    showcaseImage,
    showcaseImageTwo,
  ];

  return (
    <div className="hero-carousel" aria-hidden="true">
      <div className="hero-carousel-track">
        {images.map((image, index) => (
          <div className="hero-carousel-slide" key={index}>
            <img src={image} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

function HeroBackground() {
  return <div className="hero-background" aria-hidden="true" />;
}

function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedText(phrases[0]);
      return;
    }

    const currentPhrase = phrases[phraseIndex];
    let delay = deleting ? 38 : 76;

    if (!deleting && typedText === currentPhrase) delay = 1750;
    if (deleting && typedText.length === 0) delay = 320;

    const timer = window.setTimeout(() => {
      if (!deleting && typedText !== currentPhrase) {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      } else if (!deleting && typedText === currentPhrase) {
        setDeleting(true);
      } else if (deleting && typedText.length > 0) {
        setTypedText(typedText.slice(0, -1));
      } else {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, phraseIndex, typedText]);

  return (
    <section className="hero" id="inicio">
      <HeroBackground />

      <Navbar />

      <div className="hero-media" aria-hidden="true">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />

        <HeroCarousel />

        <div className="hero-grid-overlay" />
        <div className="hero-atmosphere" />
        <div className="hero-noise" />
      </div>

      <div className="hero-content container">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="hero-title-intro">Tecnologia que</span>
            <span className="hero-typed-line">
              <span className="hero-typed-text">{typedText}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </span>
          </h1>

          <p className="hero-description">
            Transformamos desafios reais em produtos digitais, sistemas e
            experiências que aproximam pessoas, processos e negócios.
          </p>

          <div className="hero-actions">
            <a href="#contato" className="button button-primary">
              <span>Conte seu projeto</span>
              <span className="button-icon">
                <ArrowUpRight size={18} strokeWidth={2.3} />
              </span>
            </a>

            <a href="#projetos" className="button button-ghost">
              <span>Explore nosso trabalho</span>
              <span className="button-icon">
                <ArrowRight size={17} strokeWidth={2.3} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;