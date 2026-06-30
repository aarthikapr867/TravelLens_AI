import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <style>{`
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:'Poppins',sans-serif;
      }

      body{
        background:#f5f7fa;
      }

      .hero{
        display:flex;
        justify-content:space-between;
        align-items:center;
        min-height:90vh;
        padding:60px 8%;
        background:linear-gradient(135deg,#E3F2FD,#ffffff);
      }

      .left{
        flex:1;
      }

      .left h1{
        font-size:58px;
        color:#0f172a;
        margin-bottom:20px;
      }

      .left h1 span{
        color:#2563eb;
      }

      .left p{
        font-size:20px;
        color:#555;
        line-height:1.8;
        margin-bottom:35px;
      }

      .buttons{
        display:flex;
        gap:20px;
      }

      .btn1{
        background:#2563eb;
        color:white;
        padding:15px 35px;
        border-radius:10px;
        text-decoration:none;
        font-size:18px;
      }

      .btn2{
        border:2px solid #2563eb;
        color:#2563eb;
        padding:15px 35px;
        border-radius:10px;
        text-decoration:none;
        font-size:18px;
      }

      .right{
        flex:1;
        display:flex;
        justify-content:center;
      }

      .right img{
        width:95%;
        max-width:600px;
      }

      .features{
        padding:80px 8%;
      }

      .title{
        text-align:center;
        font-size:40px;
        margin-bottom:50px;
        color:#0f172a;
      }

      .cards{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
        gap:30px;
      }

      .card{
        background:white;
        border-radius:15px;
        padding:30px;
        text-align:center;
        box-shadow:0 8px 20px rgba(0,0,0,.1);
        transition:.3s;
      }

      .card:hover{
        transform:translateY(-8px);
      }

      .card h3{
        margin:20px 0;
      }

      .card p{
        color:#666;
      }

      @media(max-width:900px){

      .hero{
      flex-direction:column;
      text-align:center;
      }

      .buttons{
      justify-content:center;
      }

      .left h1{
      font-size:42px;
      }

      }

      `}</style>

      <section className="hero">

        <div className="left">

          <h1>
            Explore Heritage with <span>TravelLens AI</span>
          </h1>

          <p>
            Plan your trip using Artificial Intelligence.
            Discover heritage places, get AI itinerary,
            photography suggestions and personalized travel guidance.
          </p>

          <div className="buttons">

            <Link className="btn1" to="/planner">
              Plan Trip
            </Link>

            <Link className="btn2" to="/destination">
              Explore
            </Link>

          </div>

        </div>

        <div className="right">

          <img src={hero} alt="Travel Hero" />

        </div>

      </section>

      <section className="features">

        <h2 className="title">
          Why Choose TravelLens AI?
        </h2>

        <div className="cards">

          <div className="card">
            <h1>🤖</h1>
            <h3>AI Planner</h3>
            <p>Create smart travel itineraries within seconds.</p>
          </div>

          <div className="card">
            <h1>📸</h1>
            <h3>Photography Guide</h3>
            <p>Get best photo spots and camera angle suggestions.</p>
          </div>

          <div className="card">
            <h1>🏛</h1>
            <h3>Heritage Explorer</h3>
            <p>Know history, timings and importance of monuments.</p>
          </div>

          <div className="card">
            <h1>🗺</h1>
            <h3>Maps</h3>
            <p>Navigate easily using integrated Google Maps.</p>
          </div>

        </div>

      </section>

      <Footer />

    </>
  );
}

export default Home;
