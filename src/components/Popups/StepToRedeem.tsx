import Popup from "../../helpers/Popup";
import "./index.scss";

const StepToRedeem = () => {
  return (
    <Popup
      className="contact-us-popup"
      hide={true}
      title={"Step To Redeem"}
      showCloseBtn={false}
    >
   <p>
    Customer to visit the promotional website and enter their Voucher Code,
    Name, Email, and Mobile No and click submit to receive their OTP
</p>
<p>
    The customer must enter the OTP, choose their preferred cash back option,
    fill in the required details, and click submit.
</p>
<p>
    The cashback will be processed on the customer's chosen cashback option
    within 24-48 business hours.
</p>
    </Popup>
  );
};

export default StepToRedeem;
