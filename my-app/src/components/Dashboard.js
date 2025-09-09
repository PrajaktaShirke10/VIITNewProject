import React from "react";
import "./Dashboard.css";
// import Student from "./Student"
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <div className="header1">
        <div className="main1">
          <ul>
            <li className="active1">
              <a href="/login">Teacher</a>
            </li>
            <li>
              <a href="/login">Student</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
          </ul>
        </div>
        <div className="title1">
          <h1>Academic Credit Course System</h1>
        </div>
      </div>
      {/* <div className="main-main">
        <div className="container">
          <div className="logo">
            <ul>
              <li className="active">
                <a href="/about">About</a>
              </li>
              <li className="active">
                <a href="/login">TEACHER</a>
              </li>
              <li className="active">
                <Link to="/login">STUDENT</Link>
              </li>
              <li class="active">
                <Link to="/login">SIGN UP</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="title">
        <h1>Academic Credit Course System</h1>
      </div> */}
    </>
  );
}

export default Dashboard;
