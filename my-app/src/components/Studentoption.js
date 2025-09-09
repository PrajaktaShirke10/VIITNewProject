// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Studentoption.css";

// const StudentOption = () => {
//   const [showStudentForm, setShowStudentForm] = useState(false);
//   const navigate = useNavigate();

//   const goToStudentForm = () => {
//     // setShowStudentForm(true);
//     navigate("/student");
//   };

//   const goToCreditStatus = () => {
//     setShowStudentForm(false);
//     navigate("/creditstatus");
//   };

//   return (
//     <div className="StudentOption">
//       <h1>Welcome to Student Page</h1>
//       <div className="options">
//         <button onClick={goToStudentForm}>Go to Student Form</button>
//         <button onClick={goToCreditStatus}>See Credit Status</button>
//       </div>
//     </div>
//   );
// };

// export default StudentOption;
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Studentoption.css";

const StudentOption = () => {
  const [userData, setUserData] = useState(null); // State to store user data
  const { username, abcid, password } = useParams(); // Get URL parameters
  const navigate = useNavigate();

  useEffect(() => {
    // Function to parse and set user data
    const parseUserData = () => {
      const user = {
        username: username,
        abcid: abcid,
        password: password,
      };
      setUserData(user);
    };

    parseUserData(); // Parse user data on component mount
  }, [username, abcid, password]); // Run whenever parameters change

  // Display user data in the console
  useEffect(() => {
    if (userData) {
      console.log("User Data:", userData);
    }
  }, [userData]); // Log user data when it changes

  const goToStudentForm = () => {
    navigate("/student");
  };

  const goToCreditStatus = () => {
    navigate("/creditstatus");
  };

  return (
    <div className="StudentOption">
      <h1>Welcome to Student Page</h1>
      <div className="options">
        <button onClick={goToStudentForm}>Go to Student Form</button>
        <button onClick={goToCreditStatus}>See Credit Status</button>
      </div>
    </div>
  );
};

export default StudentOption;
