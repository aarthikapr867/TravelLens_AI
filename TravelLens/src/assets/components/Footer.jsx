function Footer() {
  return (
    <>
      <style>{`

      footer{
        background:#0f172a;
        color:white;
        padding:50px 60px;
        margin-top:80px;
      }

      .footer-container{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
        gap:40px;
      }

      .footer-title{
        color:#38bdf8;
        margin-bottom:15px;
      }

      .footer-text{
        color:#d1d5db;
        line-height:1.7;
      }

      .footer-links{
        list-style:none;
      }

      .footer-links li{
        margin-bottom:10px;
      }

      .footer-links a{
        color:#d1d5db;
        text-decoration:none;
        transition:.3s;
      }

      .footer-links a:hover{
        color:#38bdf8;
      }

      .social-icons{
        display:flex;
        gap:15px;
        margin-top:15px;
      }

      .social-icons a{
        width:40px;
        height:40px;
        background:#1e293b;
        display:flex;
        justify-content:center;
        align-items:center;
        border-radius:50%;
        text-decoration:none;
        color:white;
        transition:.3s;
        font-size:18px;
      }

      .social-icons a:hover{
        background:#38bdf8;
      }

      .copyright{
        text-align:center;
        margin-top:40px;
        border-top:1px solid #334155;
        padding-top:20px;
        color:#94a3b8;
      }

      `}</style>

      <footer>

        <div className="footer-container">

          <div>

            <h2 className="footer-title">
              TravelLens AI
            </h2>

            <p className="footer-text">
              Smart AI-powered heritage travel planner that
              helps tourists discover beautiful places,
              generate itineraries, receive photography tips,
              and explore cultural heritage effortlessly.
            </p>

          </div>

          <div>

            <h2 className="footer-title">
              Quick Links
            </h2>

            <ul className="footer-links">

              <li><a href="/">Home</a></li>
              <li><a href="/destination">Destinations</a></li>
              <li><a href="/planner">AI Planner</a></li>
              <li><a href="/gallery">Gallery</a></li>

            </ul>

          </div>

          <div>

            <h2 className="footer-title">
              Contact
            </h2>

            <p className="footer-text">
              Email : support@travellensai.com
            </p>

            <p className="footer-text">
              Phone : +91 9876543210
            </p>

            <p className="footer-text">
              Tamil Nadu, India
            </p>

          </div>

          <div>

            <h2 className="footer-title">
              Follow Us
            </h2>

            <div className="social-icons">

              <a href="#">F</a>
              <a href="#">I</a>
              <a href="#">X</a>
              <a href="#">Y</a>

            </div>

          </div>

        </div>

        <div className="copyright">

          © 2026 TravelLens AI | All Rights Reserved

        </div>

      </footer>

    </>
  );
}

export default Footer;