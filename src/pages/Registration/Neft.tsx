import { useTranslation } from "react-i18next";
import { Form, Formik } from "formik";
import { ChangeEvent } from "react";

import { BankDetailsValidation } from "../../schema/validationSchema";
import "../CashBack/cashback.scss";
import { handleInputChange } from "../../lib/validationUtils";
import API from "../../api";
import { ERROR_IDS } from "../../api/utils";
import { EVENTS, trackEvent } from "../../lib/analytics";

type BankDetailsFormProps = {
  onSuccess: () => void;
};

const BankDetailsForm = ({ onSuccess }: BankDetailsFormProps) => {
  const { t } = useTranslation();

  return (
    <Formik
      initialValues={{
        name: "",
        bankName: "",
        branchName: "",
        ifsc: "",
        accountNumber: "",
        limit: "",
      }}
      validationSchema={BankDetailsValidation}
      onSubmit={(values,errors) => {
        //console.log("Bank Details:", values);
        //#7 Add Neft: 
        API.addNeft(values)
           .then(() => {
              trackEvent(EVENTS.CC_NEFT_CONFIRM_DETAILS);
             onSuccess();
          })
          .catch((err) => {

     const { messageId, message } = err;
                switch (messageId) {
                  case ERROR_IDS.INVALID_BANK_NAME:
                    errors.setErrors({
                      bankName:  message,
                    });
                    break;
                     case ERROR_IDS.INVALID_BANK_BRANCH_NAME:
                    errors.setErrors({
                      branchName:  message,
                    });
                    break;
                  case ERROR_IDS.INVALID_IFSC :
                    errors.setErrors({
                      ifsc:  message,
                    });
                    break;
                     case ERROR_IDS.INVALID_ACCOUNT_NUMBER :
                    errors.setErrors({
                      accountNumber:  message,
                    });
                    break;
    
    
                  default:
                    errors.setErrors({ limit: message });
                    break;
                }
          });
      }}
    >
      {({     values,
        handleChange,
        handleSubmit,
        handleBlur,
        errors,
        touched, }) => (
        <Form onSubmit={handleSubmit} className="bank-form">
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
                   {errors.name && touched.name && (
                     <p className="error">{t(errors.name)}</p>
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
                           name: "bankName",
                           value: sanitizedValue,
                         },
                       });
                       console.error(3);
                     }}
                     value={values.bankName}
                     name="bankName"
                     maxLength={100}
                     onBlur={handleBlur}
                     placeholder="Bank Name"
                   />
                   {!errors.name &&errors.bankName && touched.bankName && (
                     <p className="error">{t(errors.bankName)}</p>
                   )}
                 </div>

       
              <div className="input-group">
                   <input
                     autoComplete="off"
                     type="text"
                     onChange={(event: ChangeEvent<HTMLInputElement>) => {
                       console.error(1);
                       const sanitizedValue = handleInputChange(event, "acceptAll");
                       console.error(2);
                       handleChange({
                         ...event,
                         target: {
                           name: "branchName",
                           value: sanitizedValue,
                         },
                       });
                       console.error(3);
                     }}
                     value={values.branchName}
                     name="branchName"
                     maxLength={100}
                     onBlur={handleBlur}
                     placeholder="Bank Branch Name"
                   />
                   {!errors.name && !errors.bankName && errors.branchName && touched.branchName && (
                     <p className="error">{t(errors.branchName)}</p>
                   )}
                 </div>

        

           <div className="input-group">
              <input
                autoComplete="off"
                type="text"
                maxLength={11}
                name="ifsc"
                onChange={handleChange}
                  value={values?.ifsc?.toUpperCase()}
                onBlur={handleBlur}
                placeholder="IFSC Code"
              />
              {!errors.name &&
                !errors.bankName && !errors.branchName &&
                errors.ifsc &&
                touched.ifsc && <p className="error">{t(errors.ifsc)}</p>}
            </div>
        
           

             <div className="input-group">
              <input
                autoComplete="off"
                type="tel"
                inputMode="numeric"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const sanitizedMobileValue = handleInputChange(
                    event,
                    "number"
                  );
                  handleChange({
                    target: {
                      name: "accountNumber",
                      value: sanitizedMobileValue,
                    },
                  });
                }}
                value={values.accountNumber}
               
                name="accountNumber"
                maxLength={18}
                onBlur={handleBlur}
                placeholder="Account Number"
              />
          {!errors.name &&
                !errors.bankName && !errors.branchName && !errors.ifsc&&
                errors.accountNumber&&
                touched.accountNumber&& <p className="error">{t(errors.accountNumber)}</p>}
                {errors.limit && <p className="error">{errors.limit}</p>}
            </div>

          <button type="submit" className="btn btn-primary neft-btn ">
            CONFIRM DETAILS
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default BankDetailsForm;
