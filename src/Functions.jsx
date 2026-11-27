
function Functions() {
  return (
    <section className="functions-page">
      <div className="shalima-content">

        <p className="shalima-eyebrow">
          AN EVENING OF JOY & TOGETHERNESS
        </p>

        <h2>Shalima Celebration</h2>

        {/* DATE */}
        <div className="shalima-date">
          <span>THURSDAY</span>
          <strong>07</strong>
          <span>JANUARY 2027</span>
        </div>

        <p className="shalima-intro">
          With the blessings of Almighty Allah,
          <br />
          join us for a beautiful evening
          <br />
          celebrating Hamza & Alina.
        </p>

        {/* EVENT TIMINGS */}
        <div className="shalima-timings">

          <div className="shalima-time-card">
            <span className="time-icon">◷</span>
            <span className="time-label">GATHERING</span>
            <strong>8:00 PM</strong>
          </div>

          <div className="shalima-time-card">
            <span className="time-icon dinner-icon">♨</span>
            <span className="time-label">DINNER</span>
            <strong>10:00 PM</strong>
          </div>

        </div>

        <p className="shalima-closing">
          We look forward to celebrating
          <br />
          this special evening with you.
        </p>

      </div>
    </section>
  );
}

export default Functions;
