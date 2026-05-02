import { useState, useEffect, useRef } from 'react';

const StatsCounter = () => {
  const [counters, setCounters] = useState({
    livesImpacted: 0,
    eventsConducted: 0,
    partners: 0,
    yearsOfService: 0
  });
  
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  const targetValues = {
    livesImpacted: 5000,
    eventsConducted: 150,
    partners: 50,
    yearsOfService: 10
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = {
        livesImpacted: targetValues.livesImpacted / steps,
        eventsConducted: targetValues.eventsConducted / steps,
        partners: targetValues.partners / steps,
        yearsOfService: targetValues.yearsOfService / steps
      };

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setCounters({
          livesImpacted: Math.min(Math.floor(increment.livesImpacted * currentStep), targetValues.livesImpacted),
          eventsConducted: Math.min(Math.floor(increment.eventsConducted * currentStep), targetValues.eventsConducted),
          partners: Math.min(Math.floor(increment.partners * currentStep), targetValues.partners),
          yearsOfService: Math.min(Math.floor(increment.yearsOfService * currentStep), targetValues.yearsOfService)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounters(targetValues);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  return (
    <div 
      ref={statsRef}
      className="stats-section"
      style={{
        background: 'linear-gradient(135deg, #2563eb, #f97316)',
        color: 'white',
        padding: '40px 0',
        margin: '30px 0',
        borderRadius: '16px',
        boxShadow: '0 20px 25px -5px rgba(37, 99, 235, 0.3), 0 10px 10px -5px rgba(249, 115, 22, 0.2)'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="row">
          <div className="col-md-3 col-6">
            <div className="stat-item text-center" style={{ padding: '20px' }}>
              <span 
                className="stat-number"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  display: 'block'
                }}
              >
                {counters.livesImpacted.toLocaleString()}
              </span>
              <span 
                className="stat-label"
                style={{
                  fontSize: '1rem',
                  opacity: 0.9
                }}
              >
                Lives Impacted
              </span>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="stat-item text-center" style={{ padding: '20px' }}>
              <span 
                className="stat-number"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  display: 'block'
                }}
              >
                {counters.eventsConducted}
              </span>
              <span 
                className="stat-label"
                style={{
                  fontSize: '1rem',
                  opacity: 0.9
                }}
              >
                Events Conducted
              </span>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="stat-item text-center" style={{ padding: '20px' }}>
              <span 
                className="stat-number"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  display: 'block'
                }}
              >
                {counters.partners}
              </span>
              <span 
                className="stat-label"
                style={{
                  fontSize: '1rem',
                  opacity: 0.9
                }}
              >
                Partners
              </span>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="stat-item text-center" style={{ padding: '20px' }}>
              <span 
                className="stat-number"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  display: 'block'
                }}
              >
                {counters.yearsOfService}
              </span>
              <span 
                className="stat-label"
                style={{
                  fontSize: '1rem',
                  opacity: 0.9
                }}
              >
                Years of Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCounter;
