// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
// import "./Login.css";
// import app from "../firebaseConfig";
// import { getDatabase, ref, get } from "firebase/database";

// const Login = () => {
//   const [name, setName] = useState("");
//   const [pass, setPass] = useState("");
//   const [nameError, setNameError] = useState(false);
//   const [passError, setPassError] = useState(false);
//   const navigate = useNavigate(); // Use useNavigate instead of useHistory

//   const handleName = (e) => {
//     setName(e.target.value);
//   };

//   const handlePass = (e) => {
//     setPass(e.target.value);
//     fetchData(); //fetching data from firebase before submit
//   };

//   let [loginData, setloginData] = useState([]);

//   const fetchData = async () => {
//     const db = getDatabase(app);
//     const dbRef = ref(db, "Login");
//     const snapshot = await get(dbRef);
//     if (snapshot.exists()) {
//       setloginData(Object.values(snapshot.val()));
//     } else {
//       alert("error");
//     }
//   };
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setNameError(false);
//     setPassError(false);

//     // Find user in the temporary database
//     const user = loginData.find(
//       (u) => u.Username === name && u.Password === pass
//     );

//     if (!user) {
//       // User not found or invalid credentials
//       setNameError(true);
//       setPassError(true);
//       return;
//     }

//     // Redirect based on user type
//     switch (user.Type) {
//       case "Admin/Teacher":
//         navigate("/StudData"); // Use navigate instead of history.push
//         break;

//       case "Student":
//         //session
//         sessionStorage.setItem(
//           "user",
//           JSON.stringify({ Username: name, Password: pass })
//         );
//         console.log(sessionStorage.getItem("user"));
//         console.log(user.Type);

//         //here session used for user details
//         navigate("/studentoption"); //on user login redirect to home
//         break;
//       default:
//         // Handle other user types or cases
//         break;
//     }
//   };

//   return (
//     <div className="form-container">
//       <h1>Login</h1>
//       <form className="login-form" onSubmit={handleSubmit}>
//         <select className="field">
//           <option>Student</option>
//           <option>Teacher/Admin</option>
//         </select>
//         <input
//           className="field"
//           type="text"
//           name="username"
//           value={name}
//           onChange={handleName}
//           placeholder="Username"
//         />
//         {nameError ? (
//           <span
//             style={{ color: "red", marginBottom: "10px", marginTop: "-20px" }}
//           >
//             Username invalid
//           </span>
//         ) : (
//           ""
//         )}
//         <input
//           className="field"
//           type="password"
//           name="pwd"
//           value={pass}
//           onChange={handlePass}
//           placeholder="Password"
//         />
//         {passError ? (
//           <span
//             style={{ color: "red", marginBottom: "10px", marginTop: "-20px" }}
//           >
//             Password invalid
//           </span>
//         ) : (
//           ""
//         )}
//         <a href="#">Forgot password</a>
//         <input className="btn2" type="submit" value="Login" />
//         <h3>
//           Not a member ?<Link to="/signup">Sign Up</Link>
//         </h3>
//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";
import app from "../firebaseConfig";
import { getDatabase, ref, get } from "firebase/database";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const [nameError, setNameError] = useState(false);
  const [passError, setPassError] = useState(false);

  const navigate = useNavigate();

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handlePass = (e) => {
    setPass(e.target.value);
    fetchData();
  };

  let [loginData, setloginData] = useState([]);

  const fetchData = async () => {
    const db = getDatabase(app);
    const dbRef = ref(db, "Login");
    const snapshot = await get(dbRef);git 
    if (snapshot.exists()) {
      setloginData(Object.values(snapshot.val()));
    } else {
      alert("error");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNameError(false);
    setPassError(false);

    const user = loginData.find(
      (u) => u.Username === name && u.Password === pass
    );

    if (!user) {
      setNameError(true);
      setPassError(true);
      return;
    }

    switch (user.Type) {
      case "Admin/Teacher":
        sessionStorage.setItem(
          "admin",
          JSON.stringify({ username: name, abcid: user.ABCID, password: pass })
        );
        window.location.href = "/StudData";
        break;

      case "Student":
        // Store user data in session storage
        sessionStorage.setItem(
          "user",
          JSON.stringify({ username: name, abcid: user.ABCID, password: pass })
        );
        navigate("/studentoption");
        break;
      default:
        break;
    }
  };

  return (
    <div className="form-container">
      <h1 className="one">Login</h1>
      <form className="login-form" onSubmit={handleSubmit}>
        <select className="field">
          <option>Student</option>
          <option>Teacher/Admin</option>
        </select>
        <input
          className="field"
          type="text"
          name="username"
          value={name}
          onChange={handleName}
          placeholder="Username"
        />
        {nameError ? (
          <span
            style={{ color: "red", marginBottom: "10px", marginTop: "-20px" }}
          >
            Username invalid
          </span>
        ) : (
          ""
        )}
        <input
          className="field"
          type="password"
          name="pwd"
          value={pass}
          onChange={handlePass}
          placeholder="Password"
        />
        {passError ? (
          <span
            style={{ color: "red", marginBottom: "10px", marginTop: "-20px" }}
          >
            Password invalid
          </span>
        ) : (
          ""
        )}
        <a href="#">Forgot password</a>
        <input className="btn2" type="submit" value="Login" />
        <h3>
          Not a member ?<Link to="/signup">Sign Up</Link>
        </h3>
      </form>
    </div>
  );
};

export default Login;
