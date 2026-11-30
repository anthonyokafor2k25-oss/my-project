
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navigation/Navbar";

function Mainlayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Mainlayout;
