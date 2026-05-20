import { useMemo } from "react";
import "./SideMenu.scss";
import { useTranslation } from "react-i18next";
import { MODAL_TYPES, useGlobalModalContext } from "../../helpers/GlobalModal";
import { IMAGES } from "../../lib/assets";
import { EVENTS, trackEvent } from "../../lib/analytics";

const SideMenu = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const { showModal } = useGlobalModalContext();
  const { t } = useTranslation();
  // const url = import.meta.env.VITE_IMAGE_BASE_URL;
  const menuOptions = useMemo(
    () => [
      {
        name: "Terms & Conditions",
        route: "",
        onClick: () => {
             trackEvent(EVENTS.CC_TERM_AND_CONDITION);
    showModal(MODAL_TYPES.TERMS);
          onClose();
        },
        isDisable: false,
      },
      {
        name: "Step To Redeem",
        route: "",
        onClick: () => {
           trackEvent(EVENTS.CC_STEP_TO_REDEEM);
          showModal(MODAL_TYPES.STEP_TO_REDEEM);
          onClose();
        },
        isDisable: false,
      },
      {
        name: "Contact Us",
        route: "",
        onClick: () => {
           trackEvent(EVENTS.CC_CONTACT_US);
          showModal(MODAL_TYPES.CONTACT_US);
          onClose();
        },
        isDisable: false,
      },
    ],
    [t]
  );

  return (
    <div className={`side-menu ${open ? "opened" : "closed"}`}>
      {/* <div className="bg" onClick={onClose}>  ←</div> */}
      <div className="modal">
        <section className="side-menu-header">
          <img src={IMAGES.CLOSE_BUTTON} alt="menu" onClick={onClose} className="close-icon" />
             
        </section>

        <div className="options">
          {menuOptions.map(
            (item) =>
              !item.isDisable && (
                <div
                  className="option"
                  onClick={() => item.onClick && item.onClick()}
                  key={item.name}
                >
                  {t(item.name)}
                </div>
              )
          )}
         
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
