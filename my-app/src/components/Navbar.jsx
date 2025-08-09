import React, { useEffect, useState } from "react";
import { Link } from "react-router";


const Navbar = ()=>{

  const [scrolled,setScrolled] = useState(false);

  useEffect(()=>{

    const scrollHandler = ()=>{
      const getscrolltop = window.scrollY || document.documentElement.scrollTop;
      // console.log(getscrolltop); 

      setScrolled(getscrolltop >= 50);
    }

    window.addEventListener("scroll",scrollHandler);

    return ()=>window.removeEventListener("scroll",scrollHandler);

  },[scrolled]);

  return(
    <>
      {/* start navbar */}
        <nav className={`navbar navbar-expand-md navbar-dark fixed-top ${scrolled ? '' : 'scrolleds'}`}>
          <div className="container">

            <a href="javascript:void(0);" className="navbar-brand">
              <img src="https://www.pngall.com/wp-content/uploads/15/Jira-Logo-Transparent.png"  width="40" alt="sitelogo" />
              <span className="d-none d-md-inline ms-2">PTT Project Co.,Ltd</span>
            </a>

            <button type="button" className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div id="nav" className="navbar-collapse collapse justify-content-between">

              <ul className="navbar-nav">
                <li className="nav-item"><a href="#" className="nav-link">Home</a></li>
                <li className="nav-item"><a href="#clients" className="nav-link">Clients</a></li>
                <li className="nav-item"><a href="#about" className="nav-link">About</a></li>
                <li className="nav-item btn-group">
                  <a href="#software" className="nav-link" data-bs-toggle="dropdown">Software<i className="fa-solid fa-caret-down"></i></a>
                  <ul className="dropdown-menu">
                    <li><a href="javascript:void(0);" className="dropdown-item">Andriod App</a></li>
                    <li><a href="javascript:void(0);" className="dropdown-item">IOS App</a></li>
                    <li><a href="javascript:void(0);" className="dropdown-item">Linux App</a></li>
                    <li><a href="javascript:void(0);" className="dropdown-item">Windows App</a></li>
                  </ul>
                </li>
                <li className="nav-item"><a href="#pricing" className="nav-link">Special Pricing</a></li>
                <li className="nav-item"><a href="#contact" className="nav-link">Contact Us</a></li>
              </ul>

              <div className="">
                <a href="#signupmodal" className="btn btn-outline-light btn-sm rounded-pill" data-bs-toggle="modal">Singn Up</a>
              </div>

            </div>

          </div>
        </nav>
        {/* end navbar */}
    </>
  )

};

export default Navbar;

// 31AV 