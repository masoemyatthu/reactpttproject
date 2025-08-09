import React from "react";

import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Clients from "../components/Clients";
import Software from "../components/Software";
import Team from "../components/Team";
import Public from "../components/Public";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";
import BackToTop from "../components/BackToTop";

const HomePage = ()=>{
  return(
    <>
      <Header />
      <Navbar />
      <Clients />
      <Software />
      <Team />
      <Public />
      <Pricing />
      <Contact />
      <BackToTop />
      
    </>
  )
};

export default HomePage;