import { Form, Formik } from "formik";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { RegisterValidation } from "../../schema/validationSchema.ts";
import "../pages.scss";

import { handleInputChange } from "../../lib/validationUtils.ts";

import { useTranslation } from "react-i18next";

import CheckBox from "../../components/checkBox/CheckBox.tsx";
import {
  MODAL_TYPES,
  useGlobalModalContext,
} from "../../helpers/GlobalModal.tsx";
import API from "../../api/index.ts";
import { ERROR_IDS } from "../../api/utils.ts";
import { EVENTS, trackEvent } from "../../lib/analytics.ts";
// import assured_cashback from "../../assets/images/assured_cash_back.png";

declare const turnstile: any;

type RegisterFormProps = {
  onSuccess: () => void;
};

const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const { t } = useTranslation();
  const { showModal } = useGlobalModalContext();

  const [cloudFlareToken, setCloudFareToken] = useState("");

  const [reset, setReset] = useState(false);

  const widgetId = useRef<string | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const initializeTurnstileWidget = () => {
    const siteKey = import.meta.env.VITE_API_CLOUDFARE_SITE_KEY;

    if (!siteKey) {
      console.error(
        "Cloudflare Turnstile site key is not configured. Please set VITE_API_CLOUDFARE_SITE_KEY in your environment file.",
      );
      return;
    }

    if (typeof turnstile !== "undefined") {
      turnstile.ready(() => {
        if (!widgetId.current) {
          widgetId.current = turnstile.render("#cf-turnstile-otp", {
            sitekey: siteKey,
            theme: "light",
            callback: (token: string) => {
              // alert("token" + token);
              setCloudFareToken(token);
            },
          });
        }
      });
    } else {
      console.error("Turnstile script not loaded. Retrying...");
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        initializeTurnstileWidget();
      }, 1000);
    }
  };

  useEffect(() => {
    initializeTurnstileWidget();
  }, [reset]);
  return (
    <Formik
      key="register-form"
      initialValues={{
        name: "",
        mobile: "",
        code: "",
        email: "",
        agree: false,
        limit: "",
      }}
      validationSchema={RegisterValidation}
      onSubmit={(values, errors) => {
        // console.log("Submitted values:", values,errors);
        //#2 Register:

        if (!cloudFlareToken) {
          errors.setErrors({
            limit: "Please complete the captcha verification",
          });
          setReset((prev) => !prev);
        }

        API.register({ ...values, token: cloudFlareToken })
          .then(() => {
            trackEvent(EVENTS.CC_GET_OTP);
            onSuccess();
          })
          .catch((err) => {
            // console.log("error", err);

            setCloudFareToken("");
            if (widgetId.current) {
              turnstile.reset(widgetId.current);
            }
            setReset((prev) => !prev);
            const { messageId, message } = err;
            switch (messageId) {
              case ERROR_IDS.INVALID_NAME:
                errors.setErrors({
                  name: message,
                });
                break;
              case ERROR_IDS.INVALID_MOBILE:
                errors.setErrors({
                  mobile: message,
                });
                break;
              case ERROR_IDS.INVALID_CODE:
                errors.setErrors({
                  code: message,
                });
                break;

              default:
                errors.setErrors({ limit: message });
                break;
            }
          });
      }}
    >
      {({
        values,
        handleChange,
        handleSubmit,
        handleBlur,
        errors,
        touched,
      }) => {
        return (
          <Form onSubmit={handleSubmit} className="register-form mt-2">
            <p className="form-title">ENTER YOUR DETAILS</p>
            <div className="input-group">
              <input
                autoComplete="off"
                type="text"
                maxLength={12}
                name="code"
                // onChange={handleChange}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  console.error(1);
                  const sanitizedValue = handleInputChange(event, "voucher");
                  console.error(2);
                  handleChange({
                    ...event,
                    target: {
                      name: "code",
                      value: sanitizedValue,
                    },
                  });
                  console.error(3);
                }}
                value={values.code}
                onBlur={handleBlur}
                placeholder="Voucher Code"
              />
              {errors.code && touched.code && (
                <p className="error">{t(errors.code)}</p>
              )}
            </div>

            <div className="input-group">
              <input
                autoComplete="off"
                type="text"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  console.error(1);
                  const sanitizedValue = handleInputChange(event, "alphabet");
                  console.error(2);
                  handleChange({
                    ...event,
                    target: {
                      name: "name",
                      value: sanitizedValue,
                    },
                  });
                  console.error(3);
                }}
                value={values.name}
                name="name"
                maxLength={50}
                onBlur={handleBlur}
                placeholder="Name"
              />
              {!errors.code && errors.name && touched.name && (
                <p className="error">{t(errors.name)}</p>
              )}
            </div>
            <div className="input-group mobile-section">
              <div className="mobile-field">
                <span className="call-ind">
                  +91
                  <span className="divider" />
                </span>

                <input
                  autoComplete="off"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  name="mobile"
                  value={values.mobile}
                  onBlur={handleBlur}
                  onChange={(event) => {
                    const sanitizedMobileValue = handleInputChange(
                      event,
                      "number",
                    );
                    handleChange({
                      target: {
                        name: "mobile",
                        value: sanitizedMobileValue,
                      },
                    });
                  }}
                  placeholder="Mobile Number"
                  className="mobile-input"
                />
              </div>

              {!errors.name && errors.mobile && touched.mobile && (
                <p className="error">{t(errors.mobile)}</p>
              )}
            </div>
            <div className="input-group">
              <input
                autoComplete="off"
                type="email"
                name="email"
                value={values.email}
                onBlur={handleBlur}
                placeholder="Email ID"
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  const sanitizedValue = handleInputChange(event, "email");

                  handleChange({
                    target: {
                      name: "email",
                      value: sanitizedValue,
                    },
                  });
                }}
              />

              {!errors.name &&
                !errors.mobile &&
                !errors.code &&
                errors.email &&
                touched.email && <p className="error">{t(errors.email)}</p>}
            </div>

            <div className="input-group flex-left  checkbox gs-container align-start">
              <CheckBox
                name="agree"
                id="agree"
                onBlur={() => handleBlur}
                onChange={(checked) =>
                  handleChange({
                    target: {
                      name: "agree",
                      value: checked,
                    },
                  })
                }
              />
              <p>
                I agree to the{" "}
                <span
                  onClick={() => {
                    showModal(MODAL_TYPES.TERMS);
                    trackEvent(EVENTS.CC_HOME_TER_AND_CONDITION);
                  }}
                  className="u-line"
                >
                  Terms and Conditions
                </span>
              </p>
            </div>
            {!errors.name &&
              !errors.mobile &&
              !errors.code &&
              !errors.email &&
              !values.agree && (
                <p className="error term-Agree">{errors.agree}</p>
              )}
            {errors.limit && <p className="error">{errors.limit}</p>}

            <div id="cf-turnstile-otp"></div>

            <button className="btn btn-primary" type="submit">
              GET OTP
            </button>
          </Form>
        );
      }}
    </Formik>
  );
};

export default RegisterForm;
