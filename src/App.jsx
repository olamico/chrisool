import { Contact } from "lucide-react";
import Navbar from "./Components/Navbar";
import Profile from "./Components/Profile";
import Services from "./Components/Services";
import ContactUs from "./Components/ContactUs";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div className="">
      <Navbar />
      <Profile />
      <Services />
      <ContactUs />
      <Footer />
    </div>
  );
};

export default App;
