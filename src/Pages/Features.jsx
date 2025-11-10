import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'; 
import FeatureImage from "../assets/images/feature.jpg";

const Features = () => {
  return (
    <div className="max-w-7xl mx-auto mt-16 flex flex-col lg:flex-row items-start lg:space-x-12 px-4 sm:px-6 lg:px-8">
      
      {/* Left Side: Image */}
      <div className="w-full lg:w-1/2 mb-6 lg:mb-0 rounded-lg overflow-hidden">
          <img 
            src={FeatureImage} 
            alt="Features" 
            className="w-full h-[400px] object-cover rounded-lg shadow-lg"
          />
      </div>

      {/* Right Side: Heading, Paragraph, Button */}
      <div className="w-full lg:w-1/2 pt-4 flex flex-col justify-center">
          <p className="text-[#22B286] text-xl font-bold mb-2">Features</p>
          <h2 className="text-5xl font-semibold text-gray-800 leading-snug mb-4">
            We are always working <br/>
            to provide you the best<br/>
            of features in all <br/>
            aspects.
          </h2>
          <p className="text-gray-700 mb-6">
              At WEEKENDUX the chief determination is to clear the minds of our students about their goals, 
              while making them consistent in their ambitions and pushing them to be confident for their journey 
              towards the course of time.
              <br /><br />
              You will find every little thing on the internet in just a click of hand, 
              but here we admire that without knowledge and practice the internet may even also fail you in your life.
          </p>
           <button className="self-start mt-2 px-6 py-3 bg-[#22B286] text-white font-medium text-sm rounded-3xl shadow-lg hover:bg-green-700 transition-colors flex items-center">
            Join Us 
            <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-sm" />
          </button>
      </div>
    </div>
  );
};

export default Features;
