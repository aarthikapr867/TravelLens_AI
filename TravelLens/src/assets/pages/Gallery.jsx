import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Gallery(){

const photos=[

{
title:"Meenakshi Temple",
place:"Madurai",
image:"https://images.unsplash.com/photo-1582510003544-4d00b7f74220"
},

{
title:"Shore Temple",
place:"Mahabalipuram",
image:"https://images.unsplash.com/photo-1564507592333-c60657eea523"
},

{
title:"Brihadeeswarar Temple",
place:"Thanjavur",
image:"https://images.unsplash.com/photo-1605640840605-14ac1855827b"
},

{
title:"Vivekananda Rock",
place:"Kanyakumari",
image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
},

{
title:"Ooty Hills",
place:"Ooty",
image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb"
},

{
title:"Pamban Bridge",
place:"Rameswaram",
image:"https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce"
}

];

return(

<>

<Navbar/>

<style>{`

body{
background:#eef5fb;
font-family:Poppins,sans-serif;
}

.banner{
padding:70px;
text-align:center;
background:linear-gradient(135deg,#2563eb,#38bdf8);
color:white;
}

.banner h1{
font-size:50px;
}

.gallery{

width:90%;
margin:50px auto;

display:grid;
grid-template-columns:repeat(auto-fit,minmax(320px,1fr));

gap:30px;

}

.card{

background:white;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 20px rgba(0,0,0,.12);
transition:.3s;

}

.card:hover{

transform:translateY(-8px);

}

.card img{

width:100%;
height:240px;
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

.buttons{

display:flex;
justify-content:space-between;
margin-top:20px;

}

button{

padding:10px 18px;
border:none;
border-radius:8px;
cursor:pointer;
background:#2563eb;
color:white;

}

button:hover{

background:#1d4ed8;

}

`}</style>

<section className="banner">

<h1>Travel Gallery</h1>

<p>

Your memorable travel experiences.

</p>

</section>

<div className="gallery">

{

photos.map((item,index)=>(

<div className="card" key={index}>

<img
src={item.image}
alt={item.title}
/>

<div className="content">

<h3>{item.title}</h3>

<p>{item.place}</p>

<div className="buttons">

<button>
View
</button>

<button>
Download
</button>

<button>
Share
</button>

</div>

</div>

</div>

))

}

</div>

<Footer/>

</>

)

}

export default Gallery;