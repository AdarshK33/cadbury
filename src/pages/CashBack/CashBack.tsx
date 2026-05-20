import React, { useState } from "react";

import "../pages.scss";

import { useNavigate } from "react-router-dom";
// import { ROUTES } from "../../lib/consts";
// import API from "../../api";

import MainLayout from "../../layouts/MainLayout";
import UpiForm from "../Registration/Upi";
import BankDetailsForm from "../Registration/Neft";
import { ROUTES } from "../../lib/consts";
// import { EVENTS, trackEvent } from "../../lib/analytics";

const CashBack: React.FC = () => {
   const navigate = useNavigate();

  const [active, setActive] = useState<"NEFT" | "UPI">("UPI");
 

     function handleUpiForm() {
    
//     trackEvent(EVENTS.MOBILE_LINKED_UPI_CLICKED);
 navigate(ROUTES.THANK_YOU)
  }

  const handleBankForm= () => {
   
     navigate(ROUTES.THANK_YOU)
   // e.preventDefault();
//     API.addAmazon()
//       .then((response) => {
//         if (response?.statusCode === 200) {
//           trackEvent(EVENTS.AMAZON_CLAIM_CLICKED);
//        navigate(ROUTES.THANK_YOU_PARTICIPATION, {
//   state: { type: "amazon" }
// });
//         }
//       })
//       .catch((err) => {
//         console.log("error", err);
//         const { message } = err;
//         setCashbackError(message || `Error in claiming cashback`);
//       });
  };

  return (
    <>
     <MainLayout  className="cashback-layout gap">
        <div className="cashback-page">
         
            <p className="form-title">PAYMENT DETAILS</p>
          <div className="toggle-container">
           <div
              className={`toggle-option ${active === "UPI" ? "active" : ""}`}
              onClick={() => setActive("UPI")}
            >
              UPI
            </div>
            <div
              className={`toggle-option ${active === "NEFT" ? "active" : ""}`}
              onClick={() => setActive("NEFT")}
            >
              NEFT
            </div>
           
          </div>

          {active == "NEFT" ? (
            <>
              <div className="content-neft diplay-block">
              
               
                <BankDetailsForm onSuccess={() => handleBankForm()}></BankDetailsForm>
              </div>
              
            </>
          ) : (
            <>
              <div className="content-upi diplay-block">
                <UpiForm onSuccess={() => handleUpiForm()}></UpiForm>
              </div>
            </>
          )}
        </div>
      </MainLayout>
    </>
  );
};

export default CashBack;
