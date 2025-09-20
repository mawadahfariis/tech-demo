import AboutApp from "../home/About";
import Faq from "../home/Faq";
import FFeature from "../home/Feature";
import FForm from "../home/FForm";
import HHome from "../home/Home";
import Pricing from "../home/pricing";
import Works from "../home/Works";

const Apphome = () => {
    return (
        <div className="main">
            <HHome />
            <AboutApp />
            <FFeature/>
            <Works/>
            <Faq/>
            <Pricing/>
            <FForm/>
        </div>
    );
}

export default Apphome;