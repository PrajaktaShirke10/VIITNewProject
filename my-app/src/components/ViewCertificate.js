import React, { useState } from "react";

const ViewCertificate = () => {
  const [certificateUrl, setCertificateUrl] = useState("");

  const handleViewCertificate = (url) => {
    setCertificateUrl(url);
  };

  return (
    <div>
      {/* <h1>Teacher Dashboard</h1>
      <button onClick={() => handleViewCertificate("URL_OF_THE_CERTIFICATE")}>
        View Certificate
      </button>
      {certificateUrl && ( */}
      <img
        src="https://5.imimg.com/data5/MA/WS/UX/SELLER-6492730/promotional-school-certificate-500x500.jpg"
        alt="Certificate"
      />
      {/* )} */}
    </div>
  );
};

export default ViewCertificate;
