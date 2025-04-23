import React from "react";
import "../Components/Contact.css"; // Import external CSS


const Contact = () => {

  return (
    <>
      <div className="contact-page">
        {/* Contact Us Content */}
        <div className="con-container">
          <div className="contactus">
            <h1>Contact Us</h1>
          </div>

          {/* Locations Section */}
          <div className="locations">
            <h2>Know Our Branches</h2>
          </div>
          <div className="formMap">
            {/* Contact Form and Map in the Same Row */}
            <div className="form-and-map">
              <div className="map">
                <h2>Main Branch</h2>
                <h4>Akurdi Pune</h4>
                
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.3688816014096!2d73.76171187519469!3d18.647435682470892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b903f880a679%3A0xe99f2c2610f21b44!2sCAREER%20HUB%20TECHNOLOGY%20TRAINING%20INSTITUTE%20AKURDI%20PUNE%20-%20CAD%2F%20IT%20AND%20GERMAN%20LANGUAGE!5e0!3m2!1sen!2sin!4v1744795709337!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Map Location"
                ></iframe>
              </div>

              <div className="map">
                <h2>Pimpri Branch</h2>
                
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d78430.76702201336!2d73.75177759442718!3d18.668503284957158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9a0ee7fbfc3%3A0x286c164b22b6408e!2sCAREER%20HUB%20STUDY%20POINT%20PIMPRI%20BRANCH!5e0!3m2!1sen!2sin!4v1744796314146!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Map Location"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="formMap">
            {/* Contact Form and Map in the Same Row */}
            <div className="form-and-map">
              <div className="map">
                <h2>Thermax Chowk Branch</h2>

                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.054208420961!2d73.79207557519501!3d18.661563282459614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b940cc8b85ad%3A0x27ca24b4610146ab!2sCAREER%20HUB%20TECHNOLOGY%20THERMAX%20CHOWK%20BRANCH!5e0!3m2!1sen!2sin!4v1744796563816!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Map Location"
                ></iframe>
              </div>

              <div className="map">
                <h2>Dubai Branch</h2>

                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2429085750764!2d55.291015275383934!3d25.262412877669064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43e887be711f%3A0xdc4ad0b6825cad75!2sCAREER%20HUB%20TECHNOLOGY%20DUBAI%20BRANCH%2001!5e0!3m2!1sen!2sin!4v1744796850812!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Map Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
