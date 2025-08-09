import React, { useEffect,useState } from "react";
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';

const Clients = ()=>{

  const vehicles = [
    {
      id:1,
      title:"Toyota"
    },
    {
      id:2,
      title:"Mazda"
    },
    {
      id:3,
      title:"KIA"
    },
    {
      id:4,
      title:"Suzuki"
    }
  ];

  const phones = [
    {
      id:1,
      title:"Samsung"
    },
    {
      id:2,
      title:"Mi"
    },
    {
      id:3,
      title:"Sony"
    },
    {
      id:4,
      title:"Oppo"
    }
  ];

  return(
    <>

      {/* Start CLients Section */}
      <section id="clients" className="bg-light">
        <div className="container">

          <div className="sectiontitles">
            <h2>Our Clients</h2>
            <p>Projects We Successfully Developed. One look is worth a thousand words.</p>
          </div>

          <div className="row">

            {
              vehicles.map((vehicle)=>(
                <div key={vehicle.id} className="col-md-3 col-sm-6 mb-4">
                  <div className="card">
                    <div className="card-body">

                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-primary text-white rounded-circle p-2 me-3">
                          <FontAwesomeIcon icon="fa-solid fa-car" /> 
                        </div>
                        <h5 className="card-title mb-0">{vehicle.title}</h5>
                      </div>

                      <h6 className="card-subtitle text-muted mb-3">Vehicles</h6>
                      <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
                      <a href="javascript:void(0);" className="card-link">Website</a>
                      <a href="javascript:void(0);" className="card-link">Contact</a>
                    </div>
                  </div>
                </div>
              ))
            }

            

            {
              phones.map((phone)=>(
                <div key={phone.id} className="col-md-3 col-sm-6 mb-4">
                  <div className="card">
                    <div className="card-body">

                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-warning text-white rounded-circle p-2 me-3">
                          <FontAwesomeIcon icon="fa-solid fa-mobile-screen" /> 
                        </div>
                        <h5 className="card-title mb-0">{phone.title}</h5>
                      </div>

                      <h6 className="card-subtitle text-muted mb-3">Communicaton Techology</h6>
                      <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
                      <a href="javascript:void(0);" className="card-link">Website</a>
                      <a href="javascript:void(0);" className="card-link">Contact</a>
                    </div>
                  </div>
                </div>
              ))
            }

          </div>

        </div>
      </section>
      {/* End CLients Section */}

    </>
  )

};

export default Clients;