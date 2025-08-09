import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const Team = ()=>{

  const teams = [
    {
      id:1,
      image:"https://www.gloryassumptionspace.com/wp-content/uploads/2022/09/4_Types_of_Office_Positions_to_Consider.jpg",
      name:"Ms. Khin Myat Noe",
      title:"Operation Manager",
      desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
    },
    {
      id:2,
      image:"https://dpbnri2zg3lc2.cloudfront.net/en/wp-content/uploads/2021/01/what-is-the-difference-web-developer-web-designer.jpg",
      name:"Ms. Htet Paing",
      title:"Project Manager",
      desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
    },
    {
      id:3,
      image:"https://dpbnri2zg3lc2.cloudfront.net/en/wp-content/uploads/2021/01/Sam-CF.jpg",
      name:"Mr. Pyae Phyo Paing",
      title:"Founder & CEO",
      desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
    }
  ]

  return(
    <>

      {/* Start Team Section */}
      <section id="team" className="bg-light">
        <div className="container">

          <div className="sectiontitles">
            <h2>Our Team</h2>
            <p>Meet the talented individuals behind our success.</p>
          </div>

          <div className="row">

            {
              teams.map((team)=>(
                <div key={team.id} className="col-lg-4 col-md-6 mb-4 teamcards">
                  <div className="card">
                    <img src={team.image} className="" alt={team.id} />
                    <div className="card-body text-center">
                      <h3 className="card-title">{team.name}</h3>
                      <p className="card-subtitle lead">{team.title}</p>
                      <p className="card-text">{team.desc}</p>
                      <div className="socialicons">
                        <a href="javascript:void(0);"><FontAwesomeIcon icon="fa-brands fa-square-facebook" /></a>
                        <a href="javascript:void(0);"><FontAwesomeIcon icon="fa-brands fa-x-twitter" /></a>
                        <a href="javascript:void(0);"><FontAwesomeIcon icon="fa-brands fa-linkedin" /></a>
                        <a href="javascript:void(0);"><FontAwesomeIcon icon="fa-brands fa-instagram" /></a>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            }

          </div>

        </div>
      </section>
      {/* End Team Section */}


    </>
  )
};

export default Team;