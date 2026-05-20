import { useEffect, useState } from "react";
import "../../layouts/MainLayout.scss";

import { IMAGES } from "../../lib/assets";
import { ROUTES } from "../../lib/consts";

import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

import API from "../../api";
import { RootState, store } from "../../store/store";
import { useSelector } from "react-redux";
import { setReward } from "../../store/slices/authSlice";
import { EVENTS, trackEvent } from "../../lib/analytics";



const WonPage: React.FC = () => {
  const navigate = useNavigate();
  const { reward } = useSelector((state: RootState) => state.auth);

  const [image, setImage] = useState<string | null>(null);

  const handleImageCase = (rewardValue: number) => {
    switch (rewardValue) {
      case 25:
        setImage(IMAGES.REWARD25);
        break;

      case 40:
        setImage(IMAGES.REWARD40);
        break;

      default:
        setImage(null);
    }
  };

  useEffect(() => {
    if (reward != null) {
      handleImageCase(Number(reward));
    }
  }, [reward]);

  const handleClaimPrize = async () => {
    try {
      const response = await API.claimPrize();

      if (response?.statusCode === 200) {
         trackEvent(EVENTS.CC_CLAIM_PRIZE);
        navigate(ROUTES.CASHBACK);
        store.dispatch(setReward(""));
      }
    } catch (err) {
      console.log("error", err);
    }
  };

  return (
    <MainLayout className="Won-layout gap" hideImages={false}>
      <div className="Won-page">
        <div className="top_won_section">
          <section className="top-logo">
            <img src={IMAGES.WON} className="won-img" alt="Won" />

            {image && (
              <img
                src={image}
                alt="Reward"
                className="reward-img"
              
              />
            )}
          </section>

          <button
            className="btn btn-primary won-btn w-90 center"
            onClick={handleClaimPrize}
          >
            CLAIM PRIZE
          </button>
        </div>
      </div>
    </MainLayout>
  );
};

export default WonPage;
