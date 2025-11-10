import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import heroImage from "../assets/images/hero-image.png";
import { 
  faLaptopCode, 
  faVideo, 
  faBookOpen, 
  faChalkboardTeacher, 
  faUser, 
  faBriefcase, 
  faLightbulb,
  faChartLine,
  faUsers
} from '@fortawesome/free-solid-svg-icons';

const HeroSection = () => {
  return (
    <div className="w-full min-h-screen bg-[#f9fafb] font-sans overflow-hidden">

      {/* Hero Section */}
      <div className="flex justify-between items-center px-16 py-12">
        {/* Left Content */}
        <div className="flex-1 max-w-2xl">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Up Your <span className="text-[#24BB8C]">Skills</span> To<br />
            <span className="text-[#24BB8C]">Advance</span> Your<br />
            <span className="text-[#24BB8C]">Career</span> Path
          </h1>
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Learn UI-UX design skills with weekend UX. The latest online<br />
            learning system and material that help your knowledge growing.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#24BB8C] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1ea578] transition-colors shadow-lg">
              Get Started
            </button>
            <button className="border border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-[#24BB8C] hover:text-[#24BB8C] transition-colors">
              Get Free Trial
            </button>
          </div>

          <div className="flex gap-[70px] w-[572px] h-[40px] justify-center text-gray-700 mt-8">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <FontAwesomeIcon icon={faUser} className="text-yellow-500 text-lg" />
              <p>Public Speaking</p>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <FontAwesomeIcon icon={faBriefcase} className="text-orange-500 text-lg" />
              <p>Career-Oriented</p>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <FontAwesomeIcon icon={faLightbulb} className="text-purple-500 text-lg" />
              <p>Creative Thinking</p>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex-1 flex justify-center relative">
          <div className="relative w-[500px] h-[500px] flex items-center justify-center">
            
            {/* Green Circular Background */}
            <div className="absolute w-[450px] h-[450px] border-2 border-[#24BB8C] rounded-full opacity-20 right-10"></div>
            
            {/* Main Image */}
            <div className="bg-[#24BB8C] relative w-[420px] h-[420px] rounded-full flex items-center justify-center overflow-hidden z-10 pt-4">
              <img
                src={heroImage}
                alt="Hero"
                className="w-[95%] h-auto object-contain mt-4"
              />
            </div>

            {/* Stats Cards */}
            <div className="absolute top-4 right-4 bg-white shadow-xl rounded-2xl p-4 w-32 border border-[#24BB8C] z-20">
              <div className="flex flex-col items-center text-center">
                <FontAwesomeIcon icon={faVideo} className="text-[#24BB8C] text-xl mb-2" />
                <h4 className="font-bold text-lg text-gray-800">5K+</h4>
                <p className="text-gray-500 text-xs mt-1">Online Courses</p>
              </div>
            </div>

            <div className="absolute bottom-16 right-8 bg-white shadow-xl rounded-2xl p-4 w-36 border border-[#24BB8C] z-20">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faChalkboardTeacher} className="text-[#24BB8C] text-xl" />
                <div className="flex flex-col">
                  <h4 className="font-bold text-lg text-gray-800">250+</h4>
                  <p className="text-gray-500 text-xs">Tutors</p>
                </div>
              </div>
            </div>

            <div className="absolute top-32 left-4 bg-white shadow-xl rounded-2xl p-4 w-40 border border-[#24BB8C] z-20">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faLaptopCode} className="text-[#24BB8C] text-xl" />
                <div className="flex flex-col">
                  <h4 className="font-bold text-lg text-gray-800">2K+</h4>
                  <p className="text-gray-500 text-xs">Video Courses</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Stats Section */}
      <div className="w-full px-16 mb-12">
        <div className="flex justify-between items-center w-full">
          <div className="text-center flex-1">
            <h3 className="text-3xl font-bold text-[#24BB8C]">250+</h3>
            <p className="text-gray-500 text-med mt-1">Collaboration</p>
          </div>
          <div className="text-center flex-1">
            <h3 className="text-3xl font-bold text-gray-500">duolingo</h3>
          </div>
          <div className="text-center flex-1 flex items-center justify-center gap-3">
            <FontAwesomeIcon icon={faChartLine} className="text-gray-500 text-2xl" />
            <h3 className="text-3xl font-medium text-gray-500">codecov</h3>
          </div>
          <div className="text-center flex-1 flex items-center justify-center gap-3">
            <FontAwesomeIcon icon={faUsers} className="text-gray-500 text-2xl" />
            <div className="flex flex-col items-center">
              <span className="text-white bg-gray-500 px-2 py-1 rounded text-sm font-medium mb-1">Users</span>
              <h3 className="text-xl font-semibold text-gray-500">Testing</h3>
            </div>
          </div>
          <div className="text-center flex-1 flex items-center justify-center gap-3">
            <h3 className="text-3xl font-semibold text-gray-500">magic leap</h3>
          </div>
        </div>
      </div>

    </div>
  );
};

export default HeroSection;
