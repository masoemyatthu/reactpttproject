import React, { useEffect } from "react";
import Navbar from "./Navbar";



const Header = ()=>{

  useEffect(()=>{

    particlesJS('banner',{
            particles: {
              number: {
                value: 100,
                density: {
                  enable: true,
                  value_area: 600
                }
              },
              color: {
                value: "#ffffff"
              },
              shape: {
                type: "circle",
                stroke: {
                  width: 0,
                  color: "#000000"
                },
                polygon: {
                  nb_sides: 5
                },
                image: {
                  src: "img/github.svg",
                  width: 100,
                  height: 100
                }
              },
              opacity: {
                value: 0.5,
                random: false,
                anim: {
                  enable: false,
                  speed: 1,
                  opacity_min: 0.1,
                  sync: false
                }
              },
              size: {
                value: 5,
                random: true,
                anim: {
                  enable: false,
                  speed: 80,
                  size_min: 0.1,
                  sync: false
                }
              },
              move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                  enable: false,
                  rotateX: 300,
                  rotateY: 1200
                }
              }
            }
        });

  },[]);

  return(
    <>

      {/* Start Header Section */}
      <header>

        {/* start navbar */}
        <Navbar />
        {/* end navbar */}

        {/* start banner */}
        <div id="banner" className="banners">
          <div className="container">
            <div className="row">
              <div className="col-11 col-lg-8 col-md-10 text-center banner-contents">
                <h1 className="animates">PTT <span>Software Development Company</span></h1>
                <h2 className="animates delayones" >We help companies to digitalize their businesses.</h2>
                <p className="animates delaytwos">Properly set processes. Transparent cooperation. Predictable delivery.</p>
                <a href="#loginmodal" className="btn btn-warning btn-lg rounded-pill animates delaythrees" data-bs-toggle="modal">Get In Touch</a>
              </div>
            </div>
          </div>
        </div>


        {/* end banner */}

      </header>
      {/* End Header Section */}

      {/* START MODAL AREA */}

        {/* start signup modal */}
          <div id="signupmodal" className="modal fade">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Create Your Account</h5>
                    <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                  </div>
                  <div className="modal-body">
                    <form action="" method="">

                      <div className="mb-3">
                        <label htmlFor="signupemail" className="htmlForabel">Email address</label>
                        <input type="email" name="signupemail" id="signupemail" className="form-control" placeholder="Enter Your Email" required />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="signuppassword" className="form-label">Password</label>
                        <input type="password" name="signuppassword" id="signuppassword" className="form-control" placeholder="Enter Password" required />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="cfmpassword" className="form-label">Confirm Password</label>
                        <input type="password" name="cfmpassword" id="cfmpassword" className="form-control" placeholder="Enter Confirm Password" required />
                      </div>

                      <button type="submit" className="btn btn-primary w-100">Signup</button>
                    </form>

                  </div>
                  <div className="modal-footer justify-content-center">
                    <p>Already register? <a href="javascript:void(0);" className="text-decoration-none">Login here</a></p>
                  </div>
              </div>
            </div>
          </div>
        {/* end signup modal */}


        {/* start get in touch modal */}
        <div id="loginmodal" className="modal fade">
          <div className="modal-dialog modal-dialog-centered modal-md">
            <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Login to Your Account</h5>
                  <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <form action="" method="">

                    <div className="mb-3">
                      <label htmlFor="signinemail" className="form-label">Email address</label>
                      <input type="email" name="signinemail" id="signinemail" className="form-control" placeholder="Enter Your Email" required />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="signinpassword" className="form-label">Password</label>
                      <input type="password" name="signinpassword" id="signinpassword" className="form-control" placeholder="Enter Password" required />
                    </div>

                    <div className="form-check mb-3">
                      <input type="checkbox" name="rememberme" id="rememberme" className="form-check-input" required />
                      <label htmlFor="rememberme" className="form-check-label">Remember me</label>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">Login</button>
                  </form>

                  <div className="text-center mt-3">
                    <a href="javascript:void(0);" className="text-decoration-none">Forgot password?</a>
                  </div>
                </div>
                <div className="modal-footer justify-content-center">
                  <p>Don't have an account? <a href="javascript:void(0);" className="text-decoration-none">Sign up</a></p>
                </div>
            </div>
          </div>
        </div>
        {/* end get in touch modal */}

      {/* END MODAL AREA */}


    </>
  )
};

export default Header;