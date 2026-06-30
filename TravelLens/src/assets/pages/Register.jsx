import { Link } from "react-router-dom";

function Register() {

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration Successful");
  };

  return (
    <>
      <style>{`

      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:'Poppins',sans-serif;
      }

      body{
        background:linear-gradient(135deg,#0ea5e9,#2563eb);
      }

      .register-page{
        min-height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
      }

      .register-card{
        width:450px;
        background:rgba(255,255,255,.15);
        backdrop-filter:blur(12px);
        padding:40px;
        border-radius:20px;
        box-shadow:0 15px 35px rgba(0,0,0,.25);
        color:white;
      }

      h1{
        text-align:center;
        margin-bottom:25px;
      }

      input{
        width:100%;
        padding:15px;
        margin:10px 0;
        border:none;
        border-radius:10px;
        outline:none;
        font-size:16px;
      }

      button{
        width:100%;
        padding:15px;
        margin-top:20px;
        background:#0f172a;
        color:white;
        border:none;
        border-radius:10px;
        cursor:pointer;
        font-size:18px;
      }

      button:hover{
        background:#1e293b;
      }

      p{
        text-align:center;
        margin-top:20px;
      }

      a{
        color:#fff;
        font-weight:bold;
        text-decoration:none;
      }

      a:hover{
        color:yellow;
      }

      `}</style>

      <div className="register-page">

        <form className="register-card" onSubmit={handleRegister}>

          <h1>Create Account</h1>

          <input
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            required
          />

          <button type="submit">
            Register
          </button>

          <p>
            Already have an account?
            <Link to="/login">
              {" "}Login
            </Link>
          </p>

        </form>

      </div>

    </>
  );
}

export default Register;