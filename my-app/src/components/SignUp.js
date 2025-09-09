import React, { useState } from "react";
import "./SignUp.css";
// import axios from 'axios';
import { useNavigate } from "react-router-dom";
import app from "../firebaseConfig.js";
import { getDatabase, ref, set, push } from "firebase/database";

const SignUp = () => {
  const [name, setName] = useState();
  const [username, setUsername] = useState();
  const [pass, setPass] = useState();
  const [email, setEmail] = useState();
  const [mob, setMob] = useState();
  const [ABCID, setABCID] = useState();
  const [nameError, setNameError] = useState(false);
  const [usernameError, setUsernameError] = useState(false);
  const [passError, setPassError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [mobError, setMobError] = useState(false);
  const [ABCIDError, setABCIDError] = useState(false);
  const passRegex = /^[A-Za-z0-9@]*$/;
  const emailRegex = /^[A-Za-z0-9]+[@]+[a-z]+[.]+[a-z]*$/;

  const navigate = useNavigate();

  const handleName = (e) => {
    let name = e.target.value;
    if (name.length < 5) {
      setNameError(true);
    } else {
      setNameError(false);
    }
    setName(name);
  };
  const handleUsername = (e) => {
    let user = e.target.value;
    if (user.length < 5) {
      setUsernameError(true);
    } else {
      setUsernameError(false);
    }
    setUsername(user);
  };
  const handlePass = (e) => {
    let pass = e.target.value;
    if (!pass.match(passRegex)) {
      setPassError(true);
    } else {
      setPassError(false);
    }
    setPass(pass);
  };
  const handleEmail = (e) => {
    let email = e.target.value;
    if (!email.match(emailRegex)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
    setEmail(email);
  };
  const handleMob = (e) => {
    let mob = e.target.value;
    if (mob.length !== 10) {
      setMobError(true);
    } else {
      setMobError(false);
    }
    setMob(mob);
  };
  //jasdja
  const handleABCID = (e) => {
    let ABCID = e.target.value;
    if (ABCID.length !== 12) {
      setABCIDError(true);
    } else {
      setABCIDError(false);
    }
    setABCID(ABCID);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let name = e.target[0].value;
    if (name.length < 5) {
      setNameError(true);
    } else {
      setNameError(false);
    }
    let user = e.target[1].value;
    if (user.length < 5) {
      setUsernameError(true);
    } else {
      setUsernameError(false);
    }
    let pass = e.target[2].value;
    if (!pass.match(passRegex) || pass.length === 0) {
      setPassError(true);
    } else {
      setPassError(false);
    }
    let email = e.target[3].value;
    if (!email.match(emailRegex)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
    let mob = e.target[4].value;
    if (mob.length !== 10) {
      setMobError(true);
    } else {
      setMobError(false);
    }
    if (
      !(name.length < 5) &&
      !(user.length < 5) &&
      pass.match(passRegex) &&
      email.match(emailRegex) &&
      !(mob.length !== 10)
    ) {
      //no need to use saveData
      const db = getDatabase(app);
      const newDocRef = push(ref(db, "Login"));
      set(newDocRef, {
        Type: "Student",
        name: name,
        Username: username,
        Password: pass,
        Email: email,
        Mob: mob,
        ABCID: ABCID,
      })
        .then(() => {
          alert("SignUp successfully");
          navigate("/login");
        })
        .catch((error) => {
          alert("error: ", error.message);
        });
    }
  };

  return (
    <div className="signup-form-container">
      <h1>Sign Up</h1>
      <form className="signup-container" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleName}
          placeholder="Name"
        />
        {nameError ? (
          <span
            style={{ color: "red", marginTop: "-20px", marginBottom: "10px" }}
          >
            Invalid Name
          </span>
        ) : (
          ""
        )}
        <input
          type="text"
          name="username"
          value={username}
          onChange={handleUsername}
          placeholder="New Username"
        />
        {usernameError ? (
          <span
            style={{ color: "red", marginTop: "-20px", marginBottom: "10px" }}
          >
            Invalid Username
          </span>
        ) : (
          ""
        )}
        <input
          type="password"
          name="pass"
          value={pass}
          onChange={handlePass}
          placeholder="New Password"
        />
        {passError ? (
          <span
            style={{ color: "red", marginTop: "-20px", marginBottom: "10px" }}
          >
            Invalid Password
          </span>
        ) : (
          ""
        )}
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleEmail}
          placeholder="email"
        />
        {emailError ? (
          <span
            style={{ color: "red", marginTop: "-20px", marginBottom: "10px" }}
          >
            Invalid Email
          </span>
        ) : (
          ""
        )}
        <input
          type="text"
          name="mob"
          value={mob}
          onChange={handleMob}
          placeholder="mobile no"
        />
        {mobError ? (
          <span
            style={{ color: "red", marginTop: "-20px", marginBottom: "10px" }}
          >
            Invalid Mobile Number
          </span>
        ) : (
          ""
        )}
        <input
          type="text"
          name="ABCID"
          value={ABCID}
          onChange={handleABCID}
          placeholder="ABCID"
        />
        {ABCIDError ? (
          <span
            style={{ color: "red", marginTop: "-20px", marginBottom: "10px" }}
          >
            Invalid ABCID
          </span>
        ) : (
          ""
        )}
        <input className="btn3" type="submit" value="Sign Up" />
      </form>
    </div>
  );
};

export default SignUp;
