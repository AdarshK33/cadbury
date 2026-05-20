import { useTranslation } from "react-i18next";
import "../CashBack/cashback.scss";

// import API from "../../api/index.ts";
// import { ERROR_IDS } from "../../api/utils.ts";

import { Formik, Form, Field } from "formik";

import { UPIValidation } from "../../schema/validationSchema.ts";
import { ERROR_IDS } from "../../api/utils.ts";
import API from "../../api/index.ts";
import { EVENTS, trackEvent } from "../../lib/analytics.ts";

type UpiFormProps = {
  onSuccess: () => void;
};

const UpiForm = ({ onSuccess }: UpiFormProps) => {

  const { t } = useTranslation();

  return (
    <Formik
      key="upi-form"
      initialValues={{
        upi: "",
      }}
      validationSchema={UPIValidation}
      onSubmit={(values, { setErrors }) => {
        
         //# 6 Add Upi: 
         API.addUpi(values)
           .then(() => {
             trackEvent(EVENTS.CC_UPI_CONFIRM_DETAILS);
             onSuccess();
          })
          .catch((err) => {
          
            const { messageId, message } = err;
            const fieldMap: Record<string, keyof typeof values> = {
              [ERROR_IDS.INVALID_UPI]: "upi",
              [ERROR_IDS.DEFAULT_ERROR]: "upi",
            };
            const errorField = fieldMap[messageId] || "upi";
            setErrors({ [errorField]: message });
          });
      }}
    >
      {({ errors, touched }) => (
        <Form className="upi-form">
          <div className="inputGroup">
            <Field name="upi" placeholder="Enter your UPI ID" autoComplete="off" />

          
          </div>
  
            <p className="messageSection">
              {errors.upi && touched.upi && (
                <span className="message">{t(errors.upi)}</span>
              )}
            </p>
        <button className="btn btn-primary cashback-btn " type="submit">
              CONFIRM DETAILS
            </button>
        </Form>
      )}
    </Formik>
  );
};

export default UpiForm;
