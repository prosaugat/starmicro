// src/pages/Claim.jsx — ✅ Already compliant
import React from "react";
import InfoCard from "../components/InfoCard";
import ClaimForm from "../components/ClaimForm";

const Claim = () => {
  return (
    <div className="container py-5 px-3">
      <div className="row g-4">
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          <InfoCard
            title="Head Office"
            location="Bagamati"
            address="Bharatpur Metropolitan City, Chitwan, Bagamati"
            phone="056-494327"
            email="info@starmicro.com"
          />
          <InfoCard
            title="Province Office"
            location="Bagamati"
            address="Kathmandu Metropolitan City, Kathmandu, Bagamati"
            phone="01-4529362/63"
            email="info@starmicro.com"
          />
        </div>
        <div className="col-12 col-lg-8">
          <ClaimForm />
        </div>
      </div>
    </div>
  );
};

export default Claim;