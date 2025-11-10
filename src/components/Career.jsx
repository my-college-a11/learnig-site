import React from 'react';
import jacobImg from "../assets/images/jacob.png";

const CourseReviewCTA = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0FAF7]"> 
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center items-center mb-6">
            <span className="text-1xl font-semibold text-gray-500">Weekend</span>
        </div>

        {/* heading */}
        <h2 className="text-3xl sm:text-3xl font-semibold text-gray-900 leading-tight mb-8">
            Courses was fantastic! It is Master platformfor those <br/>
             looking to start a new career, or need a refresher.
        </h2>

        {/* Reviewer (Jacob Jones) */}
        <div className="flex flex-col items-center">
            {/* Reviewer Image */}
            <div className="w-10 h-10 rounded-full bg-gray-300 mb-2 overflow-hidden border border-white shadow-sm">
                 <img
                 src={jacobImg}
                 alt="Jacob"
                 className="w-full h-full object-cover object-center"
                 />
            </div>
            <p className="text-base font-semibold text-gray-900">
                Jacob Jones
            </p>
            <p className="text-sm text-gray-500">
                Student, National University
            </p>
        </div>

      </div>
    </section>
  );
};

export default CourseReviewCTA;