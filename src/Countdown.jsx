import Reveal from './Reveal';
import { useEffect, useState } from 'react';

// Shalima gathering begins at 8:00 PM Pakistan Standard Time.
const weddingDate = new Date('2027-01-07T20:00:00+05:00');

function getTimeRemaining() {
  const difference = weddingDate.getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
}

function Countdown() {
  const [time, setTime] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds }
  ];

  return (
    <Reveal className="countdown-paper">
      <div className="countdown-ornament">✧ ❀ ✧</div>

      <h2>Until Shalima</h2>

      <Reveal className="countdown-grid">
        {items.map((item) => (
          <div className="countdown-box" key={item.label}>
            <strong>{String(item.value).padStart(2, '0')}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </Reveal>

      <div className="countdown-bottom-ornament">✧ ❀ ✧</div>
    </Reveal>
  );
}

export default Countdown;
