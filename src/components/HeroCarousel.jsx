import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./HeroCarousel.css";

function HeroCarousel({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) return null;

  const slide = slides[activeIndex];

  function goToPrevious() {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  }

  function goToNext() {
    setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  }

  return (
    <section className="hero">
      <button className="hero-arrow hero-arrow-left" onClick={goToPrevious}>
        <ChevronLeft size={22} />
      </button>

      <div className="hero-text">
        <p className="hero-save">Save up to ${Math.round(slide.price * 0.2)}.99</p>
        <h1 className="hero-title">{slide.title}</h1>
        <p className="hero-description">{slide.description.slice(0, 90)}...</p>
        <Link to={`/product/${slide.id}`} className="hero-shop-btn">
          SHOP NOW
        </Link>
      </div>

      <div className="hero-image-wrap">
        <img src={slide.image} alt={slide.title} />
      </div>

      <button className="hero-arrow hero-arrow-right" onClick={goToNext}>
        <ChevronRight size={22} />
      </button>

      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={i === activeIndex ? "hero-dot active" : "hero-dot"}
            onClick={() => setActiveIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroCarousel;
