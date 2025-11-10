import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb, faCode, faLayerGroup } from "@fortawesome/free-solid-svg-icons";

const LearningEnvironment = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <p className="text-[#24BB8C] font-semibold text-sm uppercase tracking-wider">
          Our Services
        </p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-gray-900">
          Fostering a playful & engaging learning<br/>
          environment
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="p-6 bg-[#4ACBAE] rounded-xl shadow-lg  hover:shadow-xl text-white">
          <div className="p-3 inline-block rounded-md bg-white text-green mb-4">
            <FontAwesomeIcon icon={faLightbulb} className="w-6 h-6 text-green-300" />
          </div>
           <h3 className="text-2xl font-bold text-white mb-2">Interaction Design</h3>
          <p className="text-sm text-white mb-4">
            Lessons on design that cover the most recent advancements in web.
          </p>
          <a href="#" className="text-sm font-medium text-white hover:text-green-700">
            Learn More &gt;
          </a>
        </div>

        {/* Card 2 */}
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl">
          <div className="p-3 inline-block rounded-md bg-purple-300 mb-4">
            <FontAwesomeIcon icon={faCode} className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">UX Design Course</h3>
          <p className="text-sm text-gray-600 mb-4">
            Classes in development that cover the most recent advancements in web.
          </p>
          <a href="#" className="text-sm font-medium text-[#4ACBAE] hover:text-green-700">
            Learn More &gt;
          </a>
        </div>

        {/* Card 3 */}
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl">
          <div className="p-3 inline-block rounded-md bg-pink-300 mb-4">
            <FontAwesomeIcon icon={faLayerGroup} className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">User Interface Design</h3>
          <p className="text-sm text-gray-600 mb-4">
            User Interface Design Courses that cover the most recent advancements.
          </p>
          <a href="#" className="text-sm font-medium text-[#4ACBAE] hover:text-green-700">
            Learn More &gt;
          </a>
        </div>
      </div>
    </div>
  );
};

export default LearningEnvironment;