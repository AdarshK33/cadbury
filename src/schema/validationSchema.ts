import * as Yup from "yup";


const RegisterValidation = Yup.object().shape({
  name: Yup.string()
    .required("*Please enter your name")
    .min(3, "*Name must be at least 3 characters")
    .matches(/^(?!.* {3})(?! )[A-Za-z ]*$/, "*Please enter a valid name"),

  code: Yup.string()
    .required("*Please enter voucher code") 
    .length(12, "*Please enter a valid voucher code"),
    

  mobile: Yup.string()
    .required("*Please enter a 10-digit number")
    .matches(
      /^[6789][0-9]{9}$/,
      "*Please enter a valid mobile number"
    ),

email: Yup.string()
    .required("*Please enter your email")
    .matches(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,6}$/, "Enter a valid email")
    .email("Enter a valid email"),

  agree: Yup.boolean()
    .oneOf([true], "*Please agree to the terms & conditions")
    .required("*Please agree to the terms & conditions"),
});


const UPIValidation = Yup.object().shape({
  upi: Yup.string()
    .required("*Please enter your upi id")
    .matches(
      /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/,
      "*Please enter a valid upi id"
    ),
});

const BankDetailsValidation = Yup.object().shape({
  name: Yup.string()
    .trim()
    .matches(
      /^[a-zA-Z\s.']+$/,
      "*Please enter a valid name"
    )
    .min(3, "*Name must be at least 3 characters")
    .max(50, "*Name is too long")
    .required("*Please enter your name"),

  bankName: Yup.string()
    .trim()
    .min(3, "*Bank name must be at least 3 characters")
    .max(100, "*Bank name is too long")
    .required("*Please enter your bank name"),

  branchName: Yup.string()
    .trim()
    .min(3, "*Branch name must be at least 3 characters")
    .max(100, "*Branch name is too long")
    .required("*Please enter your bank branch name"),

  ifsc: Yup.string()
    .trim()
    .uppercase()
    .matches(
      /^[A-Z]{4}0[A-Z0-9]{6}$/,
      "*Please enter a valid ifsc code"
    )
    .required("*Please enter ifsc code"),

  accountNumber: Yup.string()
    .trim()
    .matches(
      /^[0-9]{9,18}$/,
      "*Please enter a valid account number"
    )
    .required("*Please enter account number"),
});

export {
  RegisterValidation,
  UPIValidation,
  BankDetailsValidation
};
