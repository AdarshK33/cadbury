import "./pages.scss";
import { useState } from "react";
import OtpForm from "./Registration/Otp.tsx";
import RegisterForm from "./Registration/RegistrationUser.tsx";
import MainLayout from "../layouts/MainLayout.tsx";
// import { useAppDispatch } from "../store/hooks.ts";

import { useNavigate } from "react-router-dom";
import { ROUTES } from "../lib/consts.ts";
// import RewardPopup from "./RewardPopup.tsx";

function UserRegister() {
   const navigate = useNavigate();
      // const dispatch = useAppDispatch();
  const [step, setStep] = useState<"register" | "otp">(
    "register"
  );
  // const [openPopup, setOpenPopup] = useState(false);
const setSuccessOtp=()=>{
     navigate(ROUTES.WON_PAGE);

}
  
  return (
    <>
      <MainLayout className="register-page gap" 
      hideImages={step === "otp"}
      >
        {step === "register" ? (
           <RegisterForm onSuccess={() => setStep("otp")} />
        ) : step === "otp" ? (
          <OtpForm onSuccess={() => setSuccessOtp()} />
        ) 
        : null}
      </MainLayout>
      {/* <RewardPopup openPopup={openPopup} /> */}
    </>
  );
}

export default UserRegister;
