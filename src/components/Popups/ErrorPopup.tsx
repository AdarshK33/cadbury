import Popup from "../../helpers/Popup";
import "./index.scss";
type Errors = {
  message: string;
};
const ErrorPopup = (props: Errors) => {
  return (
    <Popup modalBgClass="error-popup" hide={true} showCloseBtn={true}>
      <p className="text1">{props.message}</p>
    </Popup>
  );
};

export default ErrorPopup;
