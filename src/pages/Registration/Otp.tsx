import { useEffect, useRef, useState } from "react";
import { store } from "../../store/store";
import { setAccessToken, setReward } from "../../store/slices/authSlice";
import API from "../../api";
import { ERROR_IDS } from "../../api/utils";
import { EVENTS, trackEvent } from "../../lib/analytics";

type OtpFormProps = {
  onSuccess: () => void;
};

const OtpForm = ({ onSuccess }: OtpFormProps) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(60);

  const timer = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    if (timer.current) clearInterval(timer.current);

    let time = 30;
    setResendTimer(time);

    timer.current = setInterval(() => {
      time--;
      setResendTimer(time);

      if (time <= 0 && timer.current) {
        clearInterval(timer.current);
      }
    }, 1000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  useEffect(() => {
    if (otp.length === 6) {
      setError("");
    }
  }, [otp]);

  const resendOtp = () => {
    if (resendTimer > 0) return;

    startTimer();
//#4 Resending OTP:
  API.resendOTP()
  .then(() => {
    trackEvent(EVENTS.CC_RESEND_OTP);
  })
  .catch((err) => {
    console.error(err);
  });
  };

  const handleOtpSubmit = () => {
    if (otp.length !== 6) {
      setError("*Please enter a 6-digit OTP.");
      return;
    }
   

    setError("");
 //#3 OTP Verification:
    API.verifyOTP(otp)
      .then((response) => {
         trackEvent(EVENTS.CC_CONFIRM_OTP);
        store.dispatch(setAccessToken(response?.token));
        store.dispatch(setReward(response?.reward));
        onSuccess();
      })
      .catch((err) => {
        const { messageId, message } = err;
        if (
          messageId === ERROR_IDS.INVALID_OTP ||
          messageId === ERROR_IDS.DEFAULT_ERROR
        ) {
          setError(message);
        }
      });
  };

  return (
    <div className="otp-form">
      <p className="form-title">ENTER OTP</p>

      <div className="input-group otp-input">
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={6}
          className="otpInput"
          value={otp}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "");
            setOtp(value);
          }}
          placeholder="Enter OTP"
        />
        {error && <p className="error">{error}</p>}
      </div>

      <div className="flex-center timer-wrapper">
        <div className="timer flex-center">
          <p>{resendTimer <= 0 ? 0 : resendTimer}</p>
        </div>

        <span className="otp-text">Didn’t receive OTP yet?</span>
        <span
          className={`link ${resendTimer > 0 ? "disabled" : ""}`}
          onClick={resendOtp}
        >
          Resend
        </span>
      </div>

      <button
        className="btn btn-primary otp-btn w-90"
        type="button"
        onClick={handleOtpSubmit}
      >
        CONFIRM OTP
      </button>
    </div>
  );
};

export default OtpForm;
