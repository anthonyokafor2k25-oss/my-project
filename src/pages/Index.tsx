import OurProducts from "../components/OurProduct/OurProduct";
import Hero from "../components/Home/Hero";
import BrowseRange from "../components/Home/BrowseRange";
import RoomInspiration from "../components/RoomInspiration/RoomInspiration";
import ShareSetup from "../components/Home/ShareSetup";
import Footer from "../components/Footer/Footer";

function Index() {
  return (
   <>
  <Hero />
  <BrowseRange />
  <OurProducts />
  <RoomInspiration />
  <ShareSetup />
  <Footer/>
</>
  );
}



export default Index;