import React,{useEffect,useState} from "react";
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import { Link } from "react-router";


const Footer = ()=>{

  useEffect(()=>{
    const autoyear = document.getElementById("autoyear");
    autoyear.textContent = new Date().getFullYear();
  },[]);

  return(
    <>

      {/* Start Footer Section */}
      <footer className="bg-dark text-white py-4 m-0">
        <div className="container">
          <div className="row">

            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="mb-3">About PTT</h5>
              <p>PTT Software Project Co., Ltd is a leading software development company dedicated to delivering high-quality solutions to business worldwide.</p>
              <div className="socialicons mt-3">
                <a href="javascript:void(0);" className="text-white me-2"><FontAwesomeIcon icon="fa-brands fa-square-facebook" /></a>
                <a href="javascript:void(0);" className="text-white me-2"><FontAwesomeIcon icon="fa-brands fa-x-twitter" /></a>
                <a href="javascript:void(0);" className="text-white me-2"><FontAwesomeIcon icon="fa-brands fa-linkedin" /></a>
                <a href="javascript:void(0);" className="text-white me-2"><FontAwesomeIcon icon="fa-brands fa-instagram" /></a>
              </div>
            </div>

            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="javascript:void(0);" className="text-white text-decoration-none">Home</a></li>
                <li className="mb-2"><a href="javascript:void(0);" className="text-white text-decoration-none">Service</a></li>
                <li className="mb-2"><a href="javascript:void(0);" className="text-white text-decoration-none">About Us</a></li>
                <li className="mb-2"><a href="javascript:void(0);" className="text-white text-decoration-none">Pricing</a></li>
                <li className="mb-2"><a href="javascript:void(0);" className="text-white text-decoration-none">Conatct</a></li>
              </ul>
            </div>


            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="mb-3">Contact Info</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><FontAwesomeIcon icon="fa-solid fa-location-dot" />No.123, Aung San St, Mandalay, Myanmar</li>
                <li className="mb-2"><FontAwesomeIcon icon="fa-solid fa-phone" />+95 9422042225</li>
                <li className="mb-2"><FontAwesomeIcon icon="fa-solid fa-envelope" />info@ptt.com</li>
                <li className="mb-2"><FontAwesomeIcon icon="fa-solid fa-clock" />Mon-Fri: 9AM - 5AM</li>
              </ul>
            </div>

          </div>

          <hr className="my-4" />

          <div className="text-center">
            <p className="mb-0">&copy; <span id="autoyear"></span> PTT Software Project Co.,Ltd. All Rights Reserved.</p>
          </div>

        </div>
      </footer>
      {/* End Footer Section */}


    </>
  )
};

export default Footer;