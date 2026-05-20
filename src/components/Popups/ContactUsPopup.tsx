import Popup from "../../helpers/Popup";
import "./index.scss";

const ContactUsPopup = () => {
  return (
    <Popup
      className="contact-us-popup"
      hide={true}
      title="Contact Us"
      showCloseBtn={false}
    >
      <p>For any queries, please contact us at:</p>

      <p>
        Premier Sales Promotions Pvt. Ltd,<br />
        Mitra Towers,<br />
        Bangalore - 560001
      </p>

      <p>
        Email Support:{" "}
        <a href="mailto:feedback@bigcity.in">feedback@bigcity.in</a>
      </p>

      {/* <p>Concierge Support: 08040554855</p> */}

      <p>
        Availability – Monday to Friday, 10:30 AM to 5:30 PM<br />
        (Lines closed on public &amp; bank holidays)
      </p>
    </Popup>
  );
};

export default ContactUsPopup;
