import React, { useEffect,useState } from "react";

const Software = ()=>{

  const applications = [
    {
      id:1,
      image:"https://imgeng.jagran.com/images/2023/jun/Android%2014%20(1)1686146518996.jpg",
      title:"Android Application",
      description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry"
    },
    {
      id:2,
      image:"https://mytechmyanmar.com/wp-content/uploads/2020/04/appstore.jpg",
      title:"IOS Application",
      description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry"
    },
    {
      id:3,
      image:"https://i.ytimg.com/vi/8WbyB_2HthM/maxresdefault.jpg",
      title:"Linux Application",
      description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry"
    },
    {
      id:4,
      image:"https://i.pcmag.com/imagery/lineups/06xskoAKsVIlA7WdtvUGQmT-1.1577756249.fit_lim.size_1182x667.jpg",
      title:"Windows Application",
      description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry"
    }
  ]

  return(
    <>

      {/* Start Software Section */}
      <section id="software" className="">
        <div className="container">

          <div className="sectiontitles">
            <h2>Our Software Solutions</h2>
            <p>Projects We Successfully Developed. One look is worth a thousand words.</p>
          </div>

          <div className="row">

            {
              applications.map((application)=>(
                <div key={application.id} className="col-lg-3 col-md-6 mb-4">
                  <div className="card">
                    <div>
                      <img src={application.image} className="w-100" alt={application.id} />
                    </div>
                    <div className="card-body">
                      <h3 className="card-title">{application.title}</h3>
                      <p className="card-text">{application.description}</p>
                      <a href="javascript:void(0);" className="btn btn-outline-primary">Learn More</a>
                    </div>
                  </div>
                </div>
              ))
            }

          </div>

        </div>
      </section>
      {/* End Software Section */}

    </>
  )
  
};

export default Software;