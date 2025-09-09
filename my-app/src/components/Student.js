// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import app from "../firebaseConfig.js";
// // import { getDatabase, ref, set, push } from "firebase/database";
// // import "./Student.css";

// // function StudentForm() {
// //   const [abcId, setAbcId] = useState("");
// //   const [certificateName, setCertificateName] = useState("");
// //   const [certificateFile, setCertificateFile] = useState(null);
// //   const navigate = useNavigate();

// //   const handleSubmit = (event) => {
// //     event.preventDefault();
// //     // Validate ABC-ID
// //     if (abcId.length !== 12 || isNaN(abcId)) {
// //       alert("ABC-ID should contain exactly 12 digits.");
// //       return;
// //     }
// //     const db = getDatabase(app);
// //     const newDocRef = push(ref(db, "StudentForm"));
// //     set(newDocRef, {
// //       ABCId: abcId,
// //       CertificateName: certificateName,
// //       CertificateFile: certificateFile,
// //     })
// //       .then(() => {
// //         alert("Response submitted  successfully");
// //         navigate("/login");
// //       })
// //       .catch((error) => {
// //         alert("error: ", error.message);
// //       });
// //     // For demonstration purposes, redirecting to home page after submission
// //     navigate("/");
// //   };

// //   return (
// //     <div className="form-container">
// //       <h1>Student Form</h1>
// //       <form onSubmit={handleSubmit}>
// //         <div className="form-group">
// //           <label htmlFor="abcId">ABC-ID:</label>
// //           <input
// //             type="text"
// //             id="abcId"
// //             value={abcId}
// //             onChange={(e) => setAbcId(e.target.value)}
// //             required
// //           />
// //         </div>
// //         <div className="form-group">
// //           <label htmlFor="certificateName">Certificate Name:</label>
// //           <input
// //             type="text"
// //             id="certificateName"
// //             value={certificateName}
// //             onChange={(e) => setCertificateName(e.target.value)}
// //             required
// //           />
// //         </div>
// //         <div className="form-group">
// //           <label htmlFor="certificateFile">Upload Certificate:</label>
// //           <input
// //             type="file"
// //             id="certificateFile"
// //             onChange={(e) => setCertificateFile(e.target.files[0])}
// //             required
// //           />
// //         </div>
// //         <button type="submit">Submit</button>
// //       </form>
// //     </div>
// //   );
// // }

// // export default StudentForm;

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import app from "../firebaseConfig.js";
// import { getDatabase, ref, set, push, onValue } from "firebase/database";
// import "./Student.css";

// function Student() {
//   const [abcId, setAbcId] = useState("");
//   const [certificateName, setCertificateName] = useState("");
//   const [certificateFile, setCertificateFile] = useState("");
//   const [uploadedCertificates, setUploadedCertificates] = useState([]);
//   const navigate = useNavigate();

//   // Fetch uploaded certificates from Firebase
//   useEffect(() => {
//     const db = getDatabase(app);
//     const certificatesRef = ref(db, "StudentForm");
//     onValue(certificatesRef, (snapshot) => {
//       const data = snapshot.val();
//       if (data) {
//         const certificatesList = Object.values(data);
//         setUploadedCertificates(certificatesList);
//       } else {
//         setUploadedCertificates([]);
//       }
//     });
//   }, []);

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     // Validate ABC-ID
//     if (abcId.length !== 12 || isNaN(abcId)) {
//       alert("ABC-ID should contain exactly 12 digits.");
//       return;
//     }
//     const db = getDatabase(app);
//     const newDocRef = push(ref(db, "StudentForm"));
//     set(newDocRef, {
//       ABCId: abcId,
//       CertificateName: certificateName,
//       CertificateFile: certificateFile,
//     })
//       .then(() => {
//         alert("Response submitted successfully");
//         navigate("/");
//       })
//       .catch((error) => {
//         alert("error: ", error.message);
//       });
//     // For demonstration purposes, redirecting to home page after submission
//     navigate("/");
//   };

//   return (
//     <div className="form-container">
//       <h1>Student Form</h1>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="abcId">ABC-ID:</label>
//           <input
//             type="text"
//             id="abcId"
//             value={abcId}
//             onChange={(e) => setAbcId(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="certificateName">Certificate Name:</label>
//           <input
//             type="text"
//             id="certificateName"
//             value={certificateName}
//             onChange={(e) => setCertificateName(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="certificateFile">Upload Certificate:</label>
//           <input
//             type="text"
//             id="certificateFile"
//             onChange={(e) => setCertificateFile(e.target.value)}
//             required
//           />
//         </div>
//         <button type="submit">Submit</button>
//       </form>

//       {/* <div className="uploaded-certificates">
//         <h2>Uploaded Certificates</h2>
//         <ul>
//           {uploadedCertificates.map((certificate, index) => (
//             <li key={index}>{certificate.CertificateName}</li>
//           ))}
//         </ul>
//       </div> */}
//     </div>
//   );
// }

// export default Student;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import app from "../firebaseConfig.js";
import { getDatabase, ref, set, push, onValue } from "firebase/database";
import "./Student.css";

function Student() {
  const [abcId, setAbcId] = useState("");
  const [certificateName, setCertificateName] = useState("");
  const [certificateFile, setCertificateFile] = useState("");
  const [credit, setCredit] = useState("0");
  const [uploadedCertificates, setUploadedCertificates] = useState([]);
  const navigate = useNavigate();

  // Fetch uploaded certificates from Firebase
  useEffect(() => {
    const db = getDatabase(app);
    const certificatesRef = ref(db, "StudentForm");
    onValue(certificatesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const certificatesList = Object.values(data);
        setUploadedCertificates(certificatesList);
      } else {
        setUploadedCertificates([]);
      }
    });
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Validate ABC-ID
    if (abcId.length !== 12 || isNaN(abcId)) {
      alert("ABC-ID should contain exactly 12 digits.");
      return;
    }
    const db = getDatabase(app);
    const newDocRef = push(ref(db, "StudentForm"));
    set(newDocRef, {
      ABCId: abcId,
      CertificateName: certificateName,
      CertificateFile: certificateFile,
      credit: credit,
    })
      .then(() => {
        alert("Response submitted successfully");
      })
      .catch((error) => {
        alert("Error: " + error.message);
      });
    // For demonstration purposes, redirecting to home page after submission
    navigate("/creditstatus");
  };

  return (
    <div className="form-container">
      <h1>Student Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="abcId">ABC-ID:</label>
          <input
            type="text"
            id="abcId"
            value={abcId}
            onChange={(e) => setAbcId(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="certificateName">Certificate Name:</label>
          <input
            type="text"
            id="certificateName"
            value={certificateName}
            onChange={(e) => setCertificateName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="certificateFile">Upload Certificate:</label>
          <input
            type="text"
            id="certificateFile"
            onChange={(e) => setCertificateFile(e.target.value)}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      {/* <div className="uploaded-certificates">
        <h2>Uploaded Certificates</h2>
        <ul>
          {uploadedCertificates.map((certificate, index) => (
            <li key={index}>{certificate.CertificateName}</li>
          ))}
        </ul>
      </div> */}
    </div>
  );
}

export default Student;
