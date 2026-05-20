import { PropsWithChildren,  useState } from "react";
import "./MainLayout.scss";
import SideMenu from "../components/SideMenu/SideMenu.tsx";
 import { useLocation } from "react-router-dom";
import { IMAGES } from "../lib/assets.ts";
import { ROUTES } from "../lib/consts.ts";

// import { useSelector} from "react-redux";
// import { RootState } from "../store/store";
// import { useAppDispatch } from "../store/hooks.ts";
// import { useNavigate } from "react-router-dom";


const MainLayout = ({
  children,
  className,
  idName,
  contentClass,
   hideImages = true,
}: { className: string } & {
  backBtnClick?: () => void;
} & { contentClass?: string ,  hideImages?: boolean; } & {
  idName?: string;
} & PropsWithChildren) => {
  const location = useLocation();

  const isWonOrThankYou =
  location.pathname === ROUTES.WON_PAGE ||
  location.pathname === ROUTES.THANK_YOU;

  //  const navigate = useNavigate();
  //  const dispatch = useAppDispatch();

  const [showSideMenu, setShowSideMenu] = useState(false);



  return (
    <div className={"main-layout " + className} id={idName}>
      {<SideMenu open={showSideMenu} onClose={() => setShowSideMenu(false)} />}

        <header className={`end`}>
          {/* <header className={`${pathName === ROUTES.HOME ? "end" : ""}`}> */}
          <img
            src={IMAGES.MENU_ICON}
            onClick={() => {
              setShowSideMenu(true);
            }}
            alt="menu"
            className="menu-icon"
          />
        </header>


      



  {/* DEFAULT SCREEN  */}
  <>
 {/* TOP IMAGES */}
{!isWonOrThankYou && (
  <div className="top-section">
    <section className="top-logo">

      {/* Registration */}
      {!hideImages && (
        <>
          <img
            src={IMAGES.GET_ASSURED_CASH_BACK_HOME}
            className="main-img"
          />
          <img
            src={IMAGES.REWARD_PRICE}
            className="reward-price-img"
          />
        </>
      )}

      {/* OTP */}
      {hideImages && (
        <img
          src={IMAGES. GET_ASSURED_CASH_BACK_CUSTOM}
          className="zoom-main-img"
        />
      )}

    </section>
  </div>
)}

    <div className={`content ${contentClass}`}>
      {children}
    </div>
  </>


   
    </div>
  );
};

export default MainLayout;
