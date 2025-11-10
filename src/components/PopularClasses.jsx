import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faArrowRight } from "@fortawesome/free-solid-svg-icons";

// Images
import figma from "../assets/images/figma.jpg";
import learn from "../assets/images/learn.jpg";
import ui from "../assets/images/ui.jpg";

const PopularClasses = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-left mb-12">
          <p className="text-[#1A906B] font-semibold text-sm uppercase tracking-wider">
            Explore Programs
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-gray-900">
            Our Most Popular Class
          </h2>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl">
            Let's join our famous class, the knowledge provided will definitely be useful for you.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-[1.02] hover:shadow-2xl">
            <div className="h-48 w-full bg-gray-200">
              <img src={figma} alt="Figma UI UX Design" className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              {/* Category + Heading with Arrow */}
              <p className="text-[#1A906B] font-semibold">Design</p>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">
                  Figma UI UX Design...
                </h3>
                <FontAwesomeIcon icon={faArrowRight} className="text-gray-400 w-5 h-5 cursor-pointer hover:text-gray-600" />
              </div>
              
              <p className="text-sm text-gray-600 mb-3">
                Use Figma to get a job of UI/UX Designer and land a job at a top tech company.
              </p>

              {/* Stars */}
              <div className="flex items-center space-x-1 mb-3">
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <span className="text-xs font-semibold text-yellow-500">5</span>
                <span className="text-xs text-gray-500">(10,500)</span>
              </div>

              {/* Name and Price */}
              <div className="flex justify-between items-center">
                <p className="text-1g font-semibold text-gray-900 mb-0">Jane Cooper</p>
                 <span className="text-2xl font-bold text-[#3FC89E]">$17.84</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-[1.02] hover:shadow-2xl">
            <div className="h-48 w-full bg-gray-200">
              <img src={learn} alt="Learn With Us" className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <p className="text-[#1A906B] font-semibold">Design</p>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">Learn With Us</h3>
                <FontAwesomeIcon icon={faArrowRight} className="text-gray-400 w-5 h-5 cursor-pointer hover:text-gray-600" />
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Design With Adobe XD and Mobile App UI Design from scratch in Urdu/Hindi.
              </p>

              <div className="flex items-center space-x-1 mb-3">
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }}className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-4 h-4 text-gray-300" />
                <span className="text-xs font-semibold text-yellow-500">4.5</span>
                <span className="text-xs text-gray-500">(25,000)</span>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-1g font-semibold text-gray-900 mb-0">Ali Mirza</p>
                <span className="text-2xl font-bold text-[#3FC89E]">$8.99</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-[1.02] hover:shadow-2xl">
            <div className="h-48 w-full bg-gray-200">
              <img src={ui} alt="Building User Interface" className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <p className="text-[#1A906B] font-semibold">Design</p>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">Building User Interface...</h3>
                <FontAwesomeIcon icon={faArrowRight} className="text-gray-400 w-5 h-5 cursor-pointer hover:text-gray-600" />
              </div>
              <p className="text-sm text-gray-600 mb-3">
                How to apply the 4 principles of UI/UX design to every project. Again and Again.
              </p>

              <div className="flex items-center space-x-1 mb-3">
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-1 h-1 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-4 h-4 text-yellow-400" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-4 h-4 text-gray-300" />
                <FontAwesomeIcon icon={faStar} style={{ width: "12px", height: "12px" }} className="w-4 h-4 text-gray-300" />
                <span className="text-xs font-semibold text-yellow-500">4</span>
                <span className="text-xs text-gray-500">(2,001)</span>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-1g font-semibold text-gray-900 mb-0">Esther Howard</p>
                <span className="text-2xl font-bold text-[#3FC89E]">$11.70</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PopularClasses;
