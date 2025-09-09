// import React from "react";
// import "./StudData.css";
// import { useNavigate } from "react-router-dom";

// const StudData = () => {
//   const students = [
//     { name: "Praju", UpdateCredit: "2", Rollno: "123", ABCID: "123455788" },
//     { name: "Sameera", UpdateCredit: "3", Rollno: "123", ABCID: "123455788" },
//     { name: "Riddhi", UpdateCredit: "4", Rollno: "123", ABCID: "123455788" },
//   ];
//   return (
//     <>
//       <div className="oneheader">
//         <h1>List of Students </h1>
//       </div>
//       <table>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Rollno</th>
//             <th>ABCID</th>
//             <th>UpdateCredit</th>

//             <th>ClickHere</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((student, index) => (
//             <tr key={index}>
//               <td>{student.name}</td>
//               <td>{student.Rollno}</td>
//               <td>{student.ABCID}</td>
//               <td>{student.UpdateCredit}</td>

//               <td>
//                 <button
//                   onClick={() => {
//                     navigate("/admin");
//                   }}
//                 >
//                   View
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </>
//   );
// };

// export default StudData;

import React, { useState, useEffect } from "react";
import "./StudData.css";
import app from "../firebaseConfig.js";
import { getDatabase, ref, onValue } from "firebase/database";
import { useNavigate } from "react-router-dom";

const StudData = () => {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const db = getDatabase(app); // Assuming the Firebase app is initialized elsewhere
        const loginRef = ref(db, "Login");

        onValue(loginRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            const studentsList = Object.values(data).filter(
              (student) => student.Type === "Student"
            );
            setStudents(studentsList);
          } else {
            setStudents([]);
          }
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Function to handle view button click
  const handleViewClick = (studentRef) => {
    // Pass the student reference to the next page
    navigate(`/admin`, { state: { studentRef } });
  };

  return (
    <>
      <div className="oneheader">
        <h1>List of Students</h1>
      </div>
      <table>
        <thead>
          <tr>
            <th>Sr. No.</th>
            <th>Name</th>
            <th>ABCID</th>
            <th>ClickHere</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.ABCID}</td>
              <td>
                <button onClick={() => handleViewClick(student.ABCID)}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default StudData;
