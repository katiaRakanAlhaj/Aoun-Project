import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import NavbarMobile from "./Navbar/NavbarMobile";
import Footer from "./footer/footer";
import CookieBanner from "./cookies/cookieBanner";

function Wrapper() {
  return (
    <div className="size-full relative">
      {/* <ScrollToTop /> */}
       <div className="hidden lg:flex">
        <Navbar />
      </div>
      <div className="lg:hidden md:block">
        <NavbarMobile/> 
      </div>
      <Outlet />
      <Footer/>
      <CookieBanner />
    </div>
  );
}
export default Wrapper;
