/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, createContext, useContext } from "react";
import popups from "../components/Popups";

export const MODAL_TYPES = {
  CONTACT_US: "CONTACT_US",
  TERMS: "TERMS",
  PRIVACY: "PRIVACY",
  ERROR: "ERROR",
  FAQ: "FAQ",
  PRIVACY_NOTICE: "PRIVACY_NOTICE",
  WINNER_LIST: "WINNER_LIST",
  STEP_TO_REDEEM: "STEP_TO_REDEEM",
  
};

const MODAL_COMPONENTS = {
  [MODAL_TYPES.TERMS]: popups.TAndC,
  [MODAL_TYPES.PRIVACY]: popups.Pp,
  [MODAL_TYPES.ERROR]: popups.ErrorPopup,
  [MODAL_TYPES.FAQ]: popups.FAq,
  [MODAL_TYPES.CONTACT_US]: popups.ContactUsPopup,
  [MODAL_TYPES.STEP_TO_REDEEM]: popups.StepToRedeem,


};


type ContextType = {
  showModal: (
    modalType: string,
    modalProps?: any,
    onClose?: () => void
  ) => void;
  hideModal: (blockOnClose?: boolean) => void;
  store: any;
};

const initalState: ContextType = {
  showModal: () => {},
  hideModal: () => {},
  store: {},
};

const GlobalModalContext = createContext(initalState);
export const useGlobalModalContext = () => useContext(GlobalModalContext);

interface GlobalModalStore {
  modalType: string;
  modalProps: any; //TODO: add conditional props for each modal
  onClose: () => void;
}
export const GlobalModal: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [store, setStore] = useState<GlobalModalStore>({
    modalType: "",
    modalProps: {},
    onClose: () => {},
  });
  const { modalType, modalProps } = store || {};

  const showModal = (
    modalType: string,
    modalProps: any = {},
    onClose: () => void = () => {}
  ) => {
    setStore({
      ...store,
      modalType,
      modalProps,
      onClose,
    });
  };

  const hideModal = (blockOnClose?: boolean) => {
    setStore({
      ...store,
      modalType: "",
      modalProps: {},
      onClose: () => {},
    });
    if (blockOnClose !== true) {
      store.onClose();
    }
  };

  const renderComponent = () => {
    const ModalComponent = MODAL_COMPONENTS[modalType];
    if (!modalType || !ModalComponent) {
      return null;
    }
    // console.log(modalProps)
    return (
      <ModalComponent id="global-modal" hideModal={hideModal} {...modalProps} />
    );
  };

  return (
    <GlobalModalContext.Provider value={{ store, showModal, hideModal }}>
      {renderComponent()}
      {children}
    </GlobalModalContext.Provider>
  );
};
