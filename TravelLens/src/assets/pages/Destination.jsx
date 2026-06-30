import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Destination() {

  const places = [

    {
      name:"Madurai",
      image:"https://images.unsplash.com/photo-1582510003544-4d00b7f74220",
      desc:"Meenakshi Amman Temple and rich Tamil culture."
    },

    {
      name:"Thanjavur",
      image:"https://images.unsplash.com/photo-1605640840605-14ac1855827b",
      desc:"UNESCO Brihadeeswarar Temple."
    },

    {
      name:"Kanyakumari",
      image:"https://images.unsplash.com/photo-1587474260584-136574528ed5",
      desc:"Sunrise, Vivekananda Rock & Beaches."
    },

    {
      name:"Mahabalipuram",
      image:"https://images.unsplash.com/photo-1564507592333-c60657eea523",
      desc:"Ancient Shore Temple and sculptures."
    },

    {
      name:"Ooty",
      image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      desc:"Beautiful hills and tea plantations."
    },

    {
      name:"Rameswaram",
      image:"https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce",
      desc:"Sacred temple and Pamban Bridge."
    }

  ];

  return (

    <>

    <Navbar/>

    <style>{`

    body{
    background:#f4f7fb;
    font-family:Poppins,sans-serif;
    }

    .banner{

    text-align:center;
    padding:70px;
    background:linear-gradient(135deg,#2563eb,#38bdf8);
    color:white;

    }

    .banner h1{
    font-size:50px;
    }

    .banner p{
    margin-top:15px;
    font-size:20px;
    }

    .search{

    width:50%;
    margin:35px auto;
    display:block;
    padding:15px;
    border-radius:8px;
    border:1px solid #ccc;
    font-size:18px;

    }

    .grid{

    width:90%;
    margin:auto;
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
    gap:30px;
    padding-bottom:80px;

    }

    .card{

    background:white;
    border-radius:15px;
    overflow:hidden;
    box-shadow:0 10px 20px rgba(0,0,0,.1);
    transition:.3s;

    }

    .card:hover{

    transform:translateY(-8px);

    }

    .card img{

    width:100%;
    height:220px;
    object-fit:cover;

    }

    .content{

    padding:20px;

    }

    .content h3{

    margin-bottom:10px;

    }

    .content p{

    color:#666;

    }

    .btn{

    margin-top:20px;
    display:inline-block;
    background:#2563eb;
    color:white;
    padding:12px 25px;
    text-decoration:none;
    border-radius:8px;

    }

    `}</style>

    <section className="banner">

      <h1>Explore Destinations</h1>

      <p>
      Discover the best heritage places in Tamil Nadu
      </p>

    </section>

    <input

    className="search"

    type="text"

    placeholder="Search Destination..."

    />

    <div className="grid">

      {

      places.map((place,index)=>(

      <div className="card" key={index}>

      <img src={place.image} alt={place.name}/>

      <div className="content">

      <h3>{place.name}</h3>

      <p>{place.desc}</p>

      <Link className="btn" to="/heritage">

      View Details

      </Link>

      </div>

      </div>

      ))

      }

    </div>

    <Footer/>

    </>

  );

}

export default Destination;