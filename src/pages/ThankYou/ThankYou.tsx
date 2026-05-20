
    import "../../layouts/MainLayout.scss";


    
    import MainLayout from "../../layouts/MainLayout";
import { IMAGES } from "../../lib/assets";
    
    
    const ThankYouPage: React.FC = () => {

      
    
      return (
        <>
         <MainLayout  className="Thankyou-layout gap"
           hideImages={false}
         >
            <div className="Thankyou-page">
             
             
 <div className="thank_you_section">
     <section className="top-logo">
      <img src={IMAGES.THANK_YOU} className="thank_you_img" />
         <img src={IMAGES.GIFT} className="gift_img" />
    </section>

 

      <p className="ty-sub">
            We have received your request{" "}
           and will process within 24-48 
            business hours
          </p>

     
    </div>
            </div>
          </MainLayout>
        </>
      );
    };
    
    export default ThankYouPage;
    