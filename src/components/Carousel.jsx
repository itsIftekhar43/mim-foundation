import { useState, useEffect } from 'react';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      id: 1,
      image: "https://picsum.photos/seed/foundation1/1200/400.jpg",
      title: "Medical Camps",
      description: "Providing healthcare to communities in need"
    },
    {
      id: 2,
      image: "https://picsum.photos/seed/foundation2/1200/400.jpg",
      title: "Education Support",
      description: "Empowering children through education"
    },
    {
      id: 3,
      image: "https://picsum.photos/seed/foundation3/1200/400.jpg",
      title: "Food Distribution",
      description: "Fighting hunger in our communities"
    },
    {
      id: 4,
      image: "https://picsum.photos/seed/foundation4/1200/400.jpg",
      title: "Community Service",
      description: "Building stronger communities together"
    },
    {
      id: 5,
      image: "https://picsum.photos/seed/foundation5/1200/400.jpg",
      title: "Women Empowerment",
      description: "Supporting women's rights and opportunities"
    }
  ];

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        nextSlide();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPaused, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div 
      className="carousel-container"
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '10px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.15)',
        marginBottom: '30px'
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        className="carousel-track"
        style={{
          display: 'flex',
          transition: 'transform 0.5s ease',
          transform: `translateX(-${currentSlide * 100}%)`
        }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="carousel-slide"
            style={{
              minWidth: '100%',
              height: '400px',
              position: 'relative'
            }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            <div
              className="carousel-overlay"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(37, 99, 235, 0.9), rgba(249, 115, 22, 0.7), transparent)',
                color: 'white',
                padding: '30px'
              }}
            >
              <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '8px' }}>{slide.title}</h3>
              <p style={{ fontSize: '1rem', opacity: 0.95 }}>{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="carousel-controls"
        style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0 20px'
        }}
      >
        <button
          onClick={prevSlide}
          className="carousel-btn"
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'white';
            e.target.style.transform = 'scale(1.1)';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.9)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          <i className="bi bi-chevron-left"></i>
        </button>
        <button
          onClick={nextSlide}
          className="carousel-btn"
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'white';
            e.target.style.transform = 'scale(1.1)';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.9)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          <i className="bi bi-chevron-right"></i>
        </button>
      </div>

      {/* Carousel Indicators */}
      <div
        className="carousel-indicators"
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px'
        }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              border: 'none',
              background: currentSlide === index ? 'white' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
