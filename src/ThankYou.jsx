
import { useEffect, useRef, useState } from 'react';

function ThankYou() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`thankyou-page ${visible ? 'thankyou-visible' : ''}`}
      ref={sectionRef}
    >
      <div className="thankyou-content">

        <div className="thankyou-ornament reveal-item">
          ✧ ❀ ✧
        </div>

        <p className="thankyou-eyebrow reveal-item">
          WITH LOVE & GRATITUDE
        </p>

        <h2 className="thankyou-heading reveal-item">
          Thank You
        </h2>

        <p className="thankyou-message reveal-item">
          Your presence made our celebration
          <br />
          even more special.
        </p>

        <p className="thankyou-message reveal-item">
          May Allah bless you with
          <br />
          happiness and endless blessings.
        </p>

        <div className="thankyou-names reveal-item">
          Hamza & Alina
        </div>

        <div className="thankyou-divider reveal-item">
          ✧ ❀ ✧
        </div>

        <p className="rsvp-heading reveal-item">
          FOR ANY QUERIES
        </p>

        <div className="rsvp-contacts reveal-item">
          <a href="tel:03341891446">
            <span>Ashar</span>
            <strong>03341891446</strong>
          </a>

          <a href="tel:03323487126">
            <span>Obaid</span>
            <strong>03323487126</strong>
          </a>
        </div>

        <div className="thankyou-bottom-ornament reveal-item">
          ❧ ❀ ❧
        </div>

      </div>
    </section>
  );
}

export default ThankYou;

