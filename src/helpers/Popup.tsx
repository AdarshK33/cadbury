import { PropsWithChildren } from "react";
import { useGlobalModalContext } from "./GlobalModal.tsx";
import { IMAGES } from "../lib/assets.ts";

export interface PopupProps extends PropsWithChildren {
  title?: string;
  modalBgClass?: string;
  className?: string;
  hide?: boolean;
  hideTitle?: boolean;
  showCloseBtn?: boolean;
}

export default function Popup(props: PopupProps) {
  const { hideModal } = useGlobalModalContext();
  // const url = import.meta.env.VITE_IMAGE_BASE_URL;
  return (
    <div className={"popup " + props.className}>
      <div className="popup-bg"></div>
      <div className={"popup-modal " + props.modalBgClass}>
        {/* {props.hide && (
          <img
            src={props.showCloseBtn ? IMAGES.CLOSE_BUTTON: IMAGES.LEFT_ARROW}
            alt="Popup close"
            className="backBtn"
            onClick={() => {
              hideModal();
            }}
          />
        )} */}
        {!props.hideTitle && (
           
          <div className="header">{
            <>
             <img
            src={props.showCloseBtn ? IMAGES.CLOSE_BUTTON: IMAGES.LEFT_ARROW}
            alt="Popup close"
            className="backBtn"
            onClick={() => {
              hideModal();
            }}
          />
            <p className="title">{props.title}</p>
            </>}
            </div>
        )}

        <div className="content">{props.children}</div>
      </div>
    </div>
  );
}
