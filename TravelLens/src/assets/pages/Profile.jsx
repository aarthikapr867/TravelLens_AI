import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Profile(){

return(

<>

<Navbar/>

<style>{`

body{
background:#eef5fb;
font-family:Poppins,sans-serif;
}

.banner{

padding:60px;
text-align:center;
background:linear-gradient(135deg,#2563eb,#38bdf8);
color:white;

}

.profile{

width:90%;
max-width:1100px;
margin:50px auto;

display:grid;
grid-template-columns:1fr 2fr;

gap:30px;

}

.left{

background:white;
padding:30px;
border-radius:20px;
text-align:center;
box-shadow:0 10px 20px rgba(0,0,0,.1);

}

.left img{

width:150px;
height:150px;
border-radius:50%;
object-fit:cover;
margin-bottom:20px;

}

.left h2{

margin-bottom:10px;

}

.left p{

color:#666;
margin-bottom:8px;

}

.logout{

margin-top:20px;
width:100%;
padding:12px;
background:#ef4444;
color:white;
border:none;
border-radius:10px;
cursor:pointer;

}

.right{

background:white;
padding:30px;
border-radius:20px;
box-shadow:0 10px 20px rgba(0,0,0,.1);

}

.section{

margin-bottom:35px;

}

.section h3{

color:#2563eb;
margin-bottom:15px;

}

.trip{

background:#f8fafc;
padding:15px;
border-radius:10px;
margin-bottom:15px;

}

.trip p{

margin:5px 0;

}

button{

padding:10px 20px;
border:none;
background:#2563eb;
color:white;
border-radius:8px;
cursor:pointer;

}

@media(max-width:850px){

.profile{

grid-template-columns:1fr;

}

}

`}</style>

<section className="banner">

<h1>

My Profile

</h1>

<p>

Manage your trips and memories

</p>

</section>

<div className="profile">

<div className="left">

<img

src="https://i.pravatar.cc/300"

alt="profile"

/>

<h2>Aarthika</h2>

<p>aarthika@gmail.com</p>

<p>Tamil Nadu, India</p>

<button className="logout">

Logout

</button>

</div>

<div className="right">

<div className="section">

<h3>

Upcoming Trip

</h3>

<div className="trip">

<p><b>Destination:</b> Madurai</p>

<p><b>Date:</b> 15 August 2026</p>

<p><b>Budget:</b> ₹5000</p>

</div>

</div>

<div className="section">

<h3>

Saved Heritage Places

</h3>

<div className="trip">

Meenakshi Temple

</div>

<div className="trip">

Brihadeeswarar Temple

</div>

<div className="trip">

Shore Temple

</div>

</div>

<div className="section">

<h3>

Travel Memories

</h3>

<div className="trip">

📸 25 Photos Uploaded

</div>

<div className="trip">

⭐ 6 Favorite Places

</div>

<div className="trip">

🗺️ 3 Trips Completed

</div>

</div>

</div>

</div>

<Footer/>

</>

)

}

export default Profile;