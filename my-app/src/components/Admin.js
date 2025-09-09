import { useState, useEffect } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { getDatabase, ref, update, onValue } from "firebase/database";
import app from "../firebaseConfig.js";


function Admin() {
  const { studentRef } = useParams();
  const location = useLocation();
  const additionalData = location.state?.studentRef;
  console.log("Data from Admin", additionalData);
  const [certificateDetails, setCertificateDetails] = useState([]);

  useEffect(() => {
    console.log("additionalData:", additionalData);
    if (!additionalData) return;

    const db = getDatabase(app);
    const studentFormRef = ref(db, "StudentForm");

    onValue(studentFormRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const userCertificates = Object.entries(data).map(([myFireId, certificate]) => ({
          ...certificate,
          fireId: myFireId // Add ABCId property to each certificate object
        })).filter((item) => item.ABCId === additionalData);
        setCertificateDetails(userCertificates);
      } else {
        setCertificateDetails([]);
      }
    });
  }, [additionalData]);

  const updateCredits = (myFireId) => { // Pass myFireId as parameter
    const newCredits = prompt("Enter new credit points for the student:");
    const newCreditsNumber = parseInt(newCredits);
    if (!isNaN(newCreditsNumber)) {
      const db = getDatabase(app);
      const studentRef = ref(db, `StudentForm/${myFireId}`); // Use myFireId to target specific student
      update(studentRef, { credit: newCreditsNumber })
        .then(() => {
          alert("Credit points updated successfully.");
        })
        .catch((error) => {
          console.error("Error updating credit points:", error);
          alert("An error occurred while updating credit points.");
        });
    } else {
      alert("Please enter a valid number for credit points.");
    }
  };

  return (
    <div className="container-stud">
      <nav>
        <h1>Welcome to Admin Panel</h1>
      </nav>
      <section className="main">
        <div className="main-top">
          <h1>Student Credits</h1>
        </div>
        <section className="student">
          <div className="student-list">
            <h1>Student List</h1>
            <table className="table">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>Certificate Name</th>
                  <th>Credit Points</th>
                  <th>Details</th>
                  <th>Update Credits</th>
                </tr>
              </thead>
              <tbody>
                {certificateDetails.map((certificate, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{certificate.CertificateName}</td>
                    <td>{certificate.credit}</td>
                    <td>
                      <Link to="/viewcertificate">View Certificate</Link>
                    </td>
                    <td>
                      <button
                        onClick={() => updateCredits(certificate.fireId)}
                      >
                        Update Credits
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </div>
  );
}

export default Admin;
