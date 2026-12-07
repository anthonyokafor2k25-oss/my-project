
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navigation/Navbar";
import Footer from "../components/Footer/Footer";


function Mainlayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
    
  );
}

export default Mainlayout;
