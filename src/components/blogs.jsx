import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTag, faEdit, faCode, faBook } from "@fortawesome/free-solid-svg-icons";

// Images imports
import blog1Img from "../assets/images/blog1.jpg";
import blog2Img from "../assets/images/blog2.jpg";
import blog3Img from "../assets/images/blog3.jpg";

const BlogsSection = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 bg-white border border-gray-100 mt-8 mb-8">
      
      {/* Section Heading */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Our recent blogs</h2>
      
      {/* Blog Cards Wrapper */}
      <div className="flex flex-col md:flex-row gap-4">
        
        {/* Left Column: Two Small Blog Cards */}
        <div className="flex flex-col gap-4 w-full md:w-1/2">

          {/* Card 1 */}
          <div className="flex bg-white rounded-md overflow-hidden min-h-[200px]">
            <div className="w-1/3 bg-gray-200 flex items-center justify-center">
              <img
                src={blog1Img}
                alt="Blog 1"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-4 flex flex-col w-2/3">
              <p className="text-xs font-bold text-[#20B486] mb-2">November 18, 2014</p>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Three Pillars of User Delight</h3>
              <p className="text-sm text-gray-600 mb-4">Delight can be experienced viscerally, behaviorally, and reflectively. A great design is ...</p>
              <div className="flex gap-2 mt-auto">
                <span className="flex items-center text-pink-500 text-[12px] font-medium px-3 py-1 rounded-xl bg-pink-100">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-pink-500" />Research
                </span>
                <span className="flex items-center text-blue-600 text-[12px] font-medium px-3 py-1 rounded-xl bg-blue-100">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-blue-600" />UI UX
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex bg-white rounded-md overflow-hidden min-h-[200px]">
            <div className="w-1/3 bg-gray-200 flex items-center justify-center">
              <img
                src={blog2Img}
                alt="Blog 2"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-4 flex flex-col w-2/3">
              <p className="text-xs font-bold text-[#20B486] mb-2">September 24, 2017</p>
              <h3 className="text-lg font-bold text-gray-800 mb-2">UX Mapping Methods</h3>
              <p className="text-sm text-gray-600 mb-4">Visual-design principles can be applied consistently throughout the process of creating a polished UX map.</p>
              <div className="flex gap-2 mt-auto">
                <span className="flex items-center text-pink-500 text-[12px] font-medium px-3 py-1 rounded-xl bg-pink-100">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-pink-500" />Research
                </span>
                <span className="flex items-center text-blue-600 text-[12px] font-medium px-3 py-1 rounded-xl bg-blue-100">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-blue-600" />UI Design
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: One Large Blog Card */}
        <div className="w-full md:w-1/2">
          <div className="flex flex-col bg-white rounded-md  overflow-hidden">
            <div className="w-full h-72 bg-gray-200 flex items-center justify-center">
              <img
                src={blog3Img}
                alt="Blog 3"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-4 flex flex-col">
              <p className="text-xs font-bold text-[#20B486] mb-2">March 13, 2014</p>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Agile Development Projects and Usability</h3>
              <p className="text-sm text-gray-600 mb-4">Agile methods aim to overcome usability barriers in traditional development, but post new threats to user experience quality.</p>
              <div className="flex gap-2 mt-auto">
                <span className="flex items-center text-amber-500 text-[12px] font-medium px-4 py-1 rounded-xl bg-amber-50">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-amber-500" />Programming
                </span>
                <span className="flex items-center text-purple-500 text-[12px] font-medium px-4 py-1 rounded-xl bg-purple-50">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-purple-500" />Research
                </span>
                <span className="flex items-center text-pink-500 text-[12px] font-medium px-4 py-1 rounded-xl bg-pink-50">
                  <FontAwesomeIcon icon={faTag} className="mr-1 text-[8px] text-pink-500" />Developments
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogsSection;
