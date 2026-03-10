import React from "react";
import Navbar from "./Components/Navbar";
import Hero1 from "./Components/Hero1";
import About from "./Components/About";
import Teamphotos from "./Components/Teamphotos";
import Services from "./Components/Services";
import Experiences from "./Components/Experiences";
import Approach from "./Components/Approach";
import Questions from "./Components/Questions";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
     <div style={{ background:"#020618" }}>
      <Navbar />
      <div style={{ paddingTop: 68 }}>
      <Hero1 />
      <About />
      <Services />
      <Teamphotos />
      <Experiences />
      <Approach />
      <Questions />
      <Contact />
      <Footer/>
      </div>
      </div>
    </>
  );
}

export default App;
