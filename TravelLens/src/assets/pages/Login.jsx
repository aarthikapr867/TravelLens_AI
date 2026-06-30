import { Link } from "react-router-dom";

function Login() {

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login Successful");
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
      background:linear-gradient(135deg,#2563eb,#38bdf8);
      }

      .login-page{
      min-height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      }

      .login-card{

      width:420px;
      background:rgba(255,255,255,.15);
      backdrop-filter:blur(12px);
      border-radius:20px;
      padding:40px;
      box-shadow:0 15px 35px rgba(0,0,0,.25);
      color:white;

      }

      h1{
      text-align:center;
      margin-bottom:30px;
      }

      input{

      width:100%;
      padding:15px;
      margin:12px 0;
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
      font-size:18px;
      cursor:pointer;
      transition:.3s;

      }

      button:hover{
      background:#1e293b;
      }

      p{

      margin-top:20px;
      text-align:center;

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

      <div className="login-page">

        <form className="login-card" onSubmit={handleLogin}>

          <h1>Login</h1>

          <input
          type="email"
          placeholder="Enter Email"
          required
          />

          <input
          type="password"
          placeholder="Enter Password"
          required
          />

          <button type="submit">
          Login
          </button>

          <p>

          Don't have an account?

          <Link to="/register">

          {" "}Register

          </Link>

          </p>

        </form>

      </div>

    </>
  );
}

export default Login;