import { Route, Routes,useNavigate } from "react-router-dom";

import { useEffect } from "react";
import { useGlobalLoaderContext } from "./helpers/GlobalLoader";
import API from "./api";
 import { ROUTES } from "./lib/consts";

import UserRegister from "./pages/UserReg";

import CashBack from "./pages/CashBack/CashBack";
import WonPage from "./pages/Won/Won";
import ThankYouPage from "./pages/ThankYou/ThankYou";
import { logoutUser } from "./lib/utils";
import { store } from "./store/store";
import { setUserKey } from "./store/slices/authSlice";
 import PrivateRoute from "./helpers/PrivateRoute";
//  import { useAppDispatch } from "./store/hooks";



function App() {
     const navigate = useNavigate();
        // const dispatch = useAppDispatch();
  const { showLoader, hideLoader } = useGlobalLoaderContext();

  useEffect(() => {

    API.initialize(showLoader, hideLoader);
    // if (!isLoggedIn) {
    //   API.createUser().then((response) => {
    //     store.dispatch(setUserKey(response));
    //     if (!response.isLoggedIn && isLoggedIn) {
    //       logoutUser();
    //       navigate(ROUTES.REGISTER);
    //       toast.info("Your session has been expired");
    //     }
    //   });
    // }
   const initializeApp = async () => {
      try {
        API.initialize(showLoader, hideLoader);

      //  1️ Create User: 
        await logoutUser();
        const userResponse: any= await API.createUser();

        await store.dispatch(setUserKey(userResponse));

       navigate(ROUTES.HOME + window.location.search);
      } catch (err) {
        console.log("error", err);
      }
    };

    initializeApp();


  const handleOnline = () => API.setIsOnline(true);
    const handleOffline = () => API.setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
  const handleBackButton = async () => {

    try {
        navigate(ROUTES.HOME + window.location.search);
      //  Re-run the same initialization logic
      await logoutUser();
      const userResponse: any = await API.createUser();
      await store.dispatch(setUserKey(userResponse));

      // Navigate to Home and prevent further back navigation
    
      window.history.pushState(null, "", window.location.href);
    } catch (err) {
      console.log("error on back init:", err);
    }
  };

  // Push a dummy history entry
  window.history.pushState(null, "", window.location.href);
  window.addEventListener("popstate", handleBackButton);

  return () => {
    window.removeEventListener("popstate", handleBackButton);
  };
}, [navigate]);


  return (
    <>
    <div className="App">
      <Routes>
        <Route path={ROUTES.HOME} element={<UserRegister/>} />
        <Route path={ROUTES.CASHBACK} element={
            <PrivateRoute>
              <CashBack/>
            </PrivateRoute>
          
          
          } />
        <Route path={ROUTES.WON_PAGE} element={
           <PrivateRoute>
                <WonPage/>
            </PrivateRoute>
        
        
        } />
        <Route path={ROUTES.THANK_YOU} element={
            <PrivateRoute>
              <ThankYouPage />
           </PrivateRoute>
  
          
        } />




      </Routes>
      </div>
    </>
  );
}

export default App;