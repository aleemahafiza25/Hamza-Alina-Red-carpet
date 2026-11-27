
function Venue() {
  return (
    <section className="venue-page">

      <div className="venue-content">

        <h2 className="venue-heading">
          Where We Celebrate
        </h2>

        <div className="venue-pin">
          <span>♥</span>
        </div>

        <p className="venue-eyebrow">
          THE SHALIMA VENUE
        </p>

        <h3 className="venue-name">
          IRIS Banquet Hall
        </h3>

        <p className="venue-address">
          Block J, North Nazimabad Town,
          <br />
          Karachi, Pakistan
        </p>



        <div className="venue-map">
          <iframe
            title="IRIS Banquet Hall location"
            src="https://www.google.com/maps?q=IRIS+Banquet+Hall+Block+J+North+Nazimabad+Karachi&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <a
          className="directions-button"
          href="https://maps.app.goo.gl/5sEDFwMdXk7wRR3U7?g_st=ic"
          target="_blank"
          rel="noreferrer"
        >
          <span>➤</span>
          Get Directions
        </a>

        <p className="venue-closing">
          We look forward to welcoming you.
        </p>


      </div>

    </section>
  );
}

export default Venue;
