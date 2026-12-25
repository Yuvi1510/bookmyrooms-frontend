import GuestNavbar from "./GuestNavbar";
import Popular from "./home/Popular";
import Carousel from "./home/Carousel";

const Home = () => {
    return (
        <div className=" min-h-screen gradient-to-b from-(--light-yellow) to-white">
          <Carousel />
          <Popular />
        </div>
    );
};

export default Home;