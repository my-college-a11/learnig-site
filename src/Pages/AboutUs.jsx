import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'; 
import AboutUs1 from "../assets/images/AboutUs1.jpg";
import AboutUs2 from "../assets/images/AboutUs2.jpg";

const AboutUs = () => {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      
      {/* Top Section: Heading, Text, and Two Images */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Text */}
        <div className="lg:col-span-7 flex flex-col justify-start">
          <h1 className="text-5xl md:text-5xl font-bold leading-tight text-[#1A906B] mb-4">About Us</h1>
          <p className="text-4xl md:text-4xl font-semibold leading-tight text-gray-900 mb-4">
            <span className="text-amber-600 pb-1">WEEKEND UX</span>{' '}
            Providing The <br/>
             Best Opportunities To The <br/>
             Students Around The Globe.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-2xl">
            Weekend Ux is a UI/UX Design Academy in Delhi involved in User <br/>
            Experiences and User Interface Training and Consulting. It was started in <br/>
            2023 and is passionate towards User Interface Design/User Experience <br/>
            Design, Human Computer Interaction Design. Humankind is pushing towards <br/>
            compliance to acquire knowledge and have a wide understanding through <br/>
            the foremost courses in UI/UX Design, by <br/>
            strengthening your skills for your golden future.
          </p>
          
          <button className="self-start mt-2 px-6 py-3 bg-[#22B286] text-white font-medium text-sm rounded-3xl shadow-lg hover:bg-green-700 transition-colors flex items-center">
            Join Us 
            <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-sm" />
          </button>
        </div>

        {/* Right Column: Images with Overlap */}
        <div className="lg:col-span-5 relative h-[450px] mt-16 md:mt-0">
            
            <div className="absolute top-0 left-0 w-[95%] h-[95%] bg-white rounded-lg shadow-xl -z-10 transform translate-x-4 translate-y-4"></div>

            <div className="absolute top-0 left-0 w-[80%] h-64 rounded-lg overflow-hidden shadow-2xl z-20">
                <img
                  src={AboutUs1}
                  alt="Office Interior"
                  className="w-full h-full object-cover"
                />
            </div>
            
            <div className="absolute bottom-0 right-0 w-[80%] h-64 rounded-lg overflow-hidden shadow-2xl z-30">
                <img
                  src={AboutUs2}
                  alt="Hands on Laptop"
                  className="w-full h-full object-cover"
                />
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
