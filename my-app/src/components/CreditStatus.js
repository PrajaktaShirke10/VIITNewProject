// import React from "react";
// import "./CreditStatus.css";

// const CreditStatus = () => {
//   // Mock data for credit status
//   const creditsData = [
//     { certificate: "Viosan Certificate", credits: 4 },
//     { certificate: "IIt-Bombay", credits: 1 },
//     // { certificate: "Certificate 3", credits: 30 },
//   ];

//   return (
//     <div className="content">
//       <h2>Credit Status</h2>
//       <div className="credits-list">
//         {creditsData.map((item, index) => (
//           <div key={index} className="credit-item">
//             <p>Certificate: {item.certificate}</p>
//             <p>Credits Earned: {item.credits}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CreditStatus;

import React, { useState, useEffect } from "react";
import "./CreditStatus.css";
import app from "../firebaseConfig.js";
import { getDatabase, ref, onValue } from "firebase/database";

const CreditStatus = () => {
  const [creditsData, setCreditsData] = useState([]);

  // Fetch user session data
  const userSession = JSON.parse(sessionStorage.getItem("user"));
  const abcId = userSession ? userSession.abcid : null;

  useEffect(() => {
    console.log("abcId:", abcId);
    if (!abcId) return;

    // Fetch data from Firebase based on abcId
    const db = getDatabase(app);
    const studentFormRef = ref(db, "StudentForm");

    onValue(studentFormRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const userCertificates = Object.values(data).filter(
          (item) => item.ABCId === abcId
        );
        setCreditsData(userCertificates);
      } else {
        setCreditsData([]);
      }
    });
  }, [abcId]);

  return (
    <div className="content">
      <h2>Credit Status</h2>
      <div className="credits-list">
        {creditsData.length > 0 ? (
          creditsData.map((item, index) => (
            <div key={index} className="credit-item">
              <p>Certificate: {item.CertificateName}</p>
              <p>Credits Earned: {item.credit}</p>
              {/* add css for image */}
              <img src={item.CertificateFile} alt="Certificate" />
            </div>
          ))
        ) : (
          <p>No credits data available.</p>
        )}
      </div>
    </div>
  );
};

export default CreditStatus;
