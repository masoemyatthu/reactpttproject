import React,{useState} from "react";
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';

const Contact = ()=>{

    const [formData,setFormData] = useState({
        name:'',
        email:'',
        accept:false 
    });

    const changeHandler = (e)=>{
        // console.log(e.target);

        const {type,name,value} = e.target;

        console.log(type,name,value);

        setFormData(prev => ({
            ...prev,
            [name]:value
        }))

    }

    const submitHandler = (e)=>{
        e.preventDefault();
        console.log("Form submitted : ",formData);
    }

    return(
        <>
            {/* Start Contact Section */}
            <section id="contact" className="">
            <div className="container">

                <div className="sectiontitles">
                <h2>Contact Us</h2>
                <p>We'd love to hear from you. Get in touch with us today.</p>
                </div>

                <div className="row">

                <div className="col-lg-6 mb-4">
                    <div className="card">
                    <div  className="card-header bg-primary text-white">
                        <h5 className="mb-0">Office Location</h5>
                    </div>
                    <div className="card-body p-0 map-containers">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24078.43077742882!2d96.12116568067404!3d16.854921673006288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c194962007f863%3A0x1ce0d39a47ca647c!2sLOTTE%20HOTEL%20YANGON!5e0!3m2!1sen!2smm!4v1753970721864!5m2!1sen!2smm" style={{border:"0"}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                    <div className="card-footer">
                        <p><FontAwesomeIcon icon="fa-solid fa-phone" />+Phone : 0942204255</p>
                        <p><FontAwesomeIcon icon="fa-solid fa-envelope" />Email : info@ptt.com</p>
                        <p><FontAwesomeIcon icon="fa-solid fa-location-dot" />Address : No.123, Aung San St, Mandalay, Myanmar</p>
                    </div>
                    </div>
                </div>

                <div className="col-lg-6 mb-4">
                    <div className="card">
                    <div  className="card-header bg-primary text-white">
                        <h5 className="mb-0">Got Questions?</h5>
                    </div>
                    <div className="card-body">
                        <form onSubmit={submitHandler} className="contactforms" action="" method="">
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input type="text" name="name" id="name" className="form-control" placeholder="Enter your name" autoComplete="off" value={formData.name} onChange={changeHandler} required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="email" name="email" id="email" className="form-control" placeholder="Enter your email" autoComplete="off" value={formData.email} onChange={changeHandler} required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea type="text" name="message" id="message" className="form-control" rows="5" placeholder="Enter your message" autoComplete="off" value={formData.message} onChange={changeHandler} required ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-100 mt-3">Send Message</button>
                        </form>
                    </div>
                    <div className="card-footer">

                    </div>
                    </div>
                </div>

                </div>

            </div>
            </section>
            {/* End Contact Section */}

        </>
    )
};

export default Contact;