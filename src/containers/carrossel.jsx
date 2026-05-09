import React, { useState, useEffect, useCallback } from 'react';
import Button from './Button';
import './carrossel.css';

const slides = [
  {
    img: '/images/carrosel1.jpeg',
    title: '',
    subtitle: '',
    cta: 'Produtos',
    href: '#'
  },
  {
    img: '/images/carrosel..avif',
    title: '',
    subtitle: '',
    cta: 'Instagram',
    href: 'https://www.instagram.com/supersouzabueno/'
  },
  {
    img: '/images/carrosel.jpeg',
    title: 'Nossa História',
    subtitle: 'Conheça nossa trajetória',
    cta: 'Nossa História',
    href: '#historia'
  }
];

function Carrossel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const updateSlideIndex = useCallback(() => {
    document.documentElement.style.setProperty('--slide-index', currentSlide);
  }, [currentSlide]);

  useEffect(() => {
    updateSlideIndex();
  }, [currentSlide, updateSlideIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((curr) => (curr + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const prevSlide = () => {
    setCurrentSlide((curr) => (curr - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((curr) => (curr + 1) % slides.length);
  };

  const handleCTA = useCallback((href) => {
    const target = href.startsWith('http') ? '_blank' : '_self';
    window.open(href, target);
    if (!href.startsWith('http')) {
      window.location.hash = href.replace(/^#/, '');
    }
  }, []);

  return (
    <div className="carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div className="carousel-slide" key={index}>
            <img src={slide.img} alt={slide.title} className="slide-img" />
            <div className="slide-content">
              <h2>{slide.title}</h2>
              <p>{slide.subtitle}</p>
              <Button onClick={() => handleCTA(slide.href)}>
                {slide.cta}
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <span
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            key={index}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
      <button className="carousel-prev" onClick={prevSlide}>
        ‹
      </button>
      <button className="carousel-next" onClick={nextSlide}>
        ›
      </button>
    </div>
  );
}

export default Carrossel;

