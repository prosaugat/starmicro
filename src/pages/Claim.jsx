// src/pages/Claim.jsx — ✅ Already compliant
import ClaimForm from "../components/ClaimForm";

const Claim = () => {
  return (
    <div className="container py-5 px-3"style={{ marginTop: '90px' }}>
      <div className="row g-4">
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          
        </div>
        <div className="col-12 col-lg-8">
          <ClaimForm />
        </div>
      </div>
    </div>
  );
};

export default Claim;