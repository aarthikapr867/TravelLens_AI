import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Heritage(){

const monuments=[

{
name:"Meenakshi Amman Temple",
place:"Madurai",
history:"One of India's most famous temples dedicated to Goddess Meenakshi. Built over 2000 years ago.",
time:"5:00 AM - 9:30 PM",
fee:"Free Entry",
tip:"Best photography at sunrise from East Tower.",
image:"https://images.unsplash.com/photo-1582510003544-4d00b7f74220"
},

{
name:"Brihadeeswarar Temple",
place:"Thanjavur",
history:"UNESCO World Heritage Site built by Raja Raja Chola.",
time:"6:00 AM - 8:30 PM",
fee:"Free Entry",
tip:"Golden hour gives amazing photos.",
image:"https://images.unsplash.com/photo-1605640840605-14ac1855827b"
},

{
name:"Shore Temple",
place:"Mahabalipuram",
history:"Ancient temple located beside the Bay of Bengal.",
time:"6:00 AM - 6:00 PM",
fee:"₹40",
tip:"Capture from beach side during sunset.",
image:"https://images.unsplash.com/photo-1564507592333-c60657eea523"
}

];

return(

<>

<Navbar/>

<style>{`

body{
background:#f5f7fb;
font-family:Poppins,sans-serif;
}

.banner{

padding:70px;
text-align:center;
background:linear-gradient(135deg,#1d4ed8,#38bdf8);
color:white;

}

.banner h1{

font-size:50px;

}

.container{

width:90%;
margin:50px auto;

}

.card{

display:flex;
gap:25px;
background:white;
margin-bottom:35px;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 20px rgba(0,0,0,.12);

}

.card img{

width:350px;
height:280px;
object-fit:cover;

}

.content{

padding:25px;

}

.content h2{

color:#0f172a;

}

.content h4{

margin:12px 0;
color:#2563eb;

}

.content p{

line-height:1.7;
margin-bottom:10px;

}

.buttons{

margin-top:20px;
display:flex;
gap:15px;

}

button{

padding:12px 25px;
border:none;
border-radius:8px;
background:#2563eb;
color:white;
cursor:pointer;

}

button:hover{

background:#1d4ed8;

}

@media(max-width:900px){

.card{

flex-direction:column;

}

.card img{

width:100%;

}

}

`}</style>

<section className="banner">

<h1>Heritage Explorer</h1>

<p>
Know the history before you visit.
</p>

</section>

<div className="container">

{

monuments.map((item,index)=>(

<div className="card" key={index}>

<img
src={item.image}
alt={item.name}
/>

<div className="content">

<h2>{item.name}</h2>

<h4>{item.place}</h4>

<p>

<b>History:</b>

{item.history}

</p>

<p>

<b>Opening Time:</b>

{item.time}

</p>

<p>

<b>Entry Fee:</b>

{item.fee}

</p>

<p>

<b>AI Photography Tip:</b>

{item.tip}

</p>

<div className="buttons">

<button>

View on Map

</button>

<button>

Listen Story

</button>

<button>

Save Place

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

export default Heritage;