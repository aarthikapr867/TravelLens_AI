import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Planner() {

  const [destination,setDestination]=useState("");
  const [days,setDays]=useState("");
  const [budget,setBudget]=useState("");
  const [interest,setInterest]=useState("");

  const generateTrip=()=>{

    if(destination==="" || days==="" || budget===""){

      alert("Please fill all fields");

      return;

    }

    alert("AI Trip Planner will be connected in Backend.");

  }

  return(

  <>

  <Navbar/>

  <style>{`

  body{

  background:#eef4fb;
  font-family:Poppins,sans-serif;

  }

  .planner{

  max-width:700px;
  margin:60px auto;
  background:white;
  padding:40px;
  border-radius:20px;
  box-shadow:0 15px 30px rgba(0,0,0,.15);

  }

  h1{

  text-align:center;
  margin-bottom:35px;
  color:#0f172a;

  }

  label{

  font-weight:bold;

  }

  input,select{

  width:100%;
  padding:14px;
  margin-top:8px;
  margin-bottom:20px;
  border-radius:10px;
  border:1px solid #ccc;
  font-size:16px;

  }

  button{

  width:100%;
  padding:16px;
  border:none;
  border-radius:10px;
  background:#2563eb;
  color:white;
  font-size:18px;
  cursor:pointer;

  }

  button:hover{

  background:#1d4ed8;

  }

  .output{

  margin-top:30px;
  background:#f1f5f9;
  padding:25px;
  border-radius:15px;

  }

  `}</style>

  <div className="planner">

  <h1>AI Travel Planner</h1>

  <label>Destination</label>

  <input

  type="text"

  placeholder="Example : Madurai"

  value={destination}

  onChange={(e)=>setDestination(e.target.value)}

  />

  <label>No of Days</label>

  <input

  type="number"

  value={days}

  onChange={(e)=>setDays(e.target.value)}

  />

  <label>Budget (₹)</label>

  <input

  type="number"

  value={budget}

  onChange={(e)=>setBudget(e.target.value)}

  />

  <label>Interest</label>

  <select

  value={interest}

  onChange={(e)=>setInterest(e.target.value)}

  >

  <option>Select</option>

  <option>Temple</option>

  <option>Nature</option>

  <option>Photography</option>

  <option>Adventure</option>

  <option>Food</option>

  </select>

  <button

  onClick={generateTrip}

  >

  Generate AI Trip

  </button>

  <div className="output">

  <h3>AI Recommendation</h3>

  <p>

  Destination : {destination}

  </p>

  <p>

  Days : {days}

  </p>

  <p>

  Budget : ₹{budget}

  </p>

  <p>

  Interest : {interest}

  </p>

  <hr/>

  <p>

  After integrating Gemini AI,
  this section will automatically
  generate a complete itinerary,
  hotel suggestions,
  food recommendations,
  photography spots,
  and nearby heritage places.

  </p>

  </div>

  </div>

  <Footer/>

  </>

  )

}

export default Planner;