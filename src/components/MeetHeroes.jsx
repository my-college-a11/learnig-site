import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';

import theresaImg from "../assets/images/theresa.png";
import courtneyImg from "../assets/images/courtney.png";
import albertImg from "../assets/images/albert.png";
import marvinImg from "../assets/images/marvin.png";


const MeetHeroes = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block py-1 px-3 mb-3 rounded-full">
            <span className="text-sm font-semibold text-[#22B286]">Tutors</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Meet the Heroes
          </h1>
          <p className="text-base text-gray-600 max-w-3xl mx-auto">
            On Weekend UX, Instructors from all over the world instruct millions of students. <br/>
            We offer the knowledge and abilities.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Card 1 */}
          <div className="flex flex-col items-center text-center p-4 bg-gray-50">
            <div className="w-20 h-20 rounded-full bg-gray-200 mb-4 overflow-hidden border-2 border-white shadow-md">
                <img
                src={theresaImg}
                alt="Theresa Webb"
                className="w-full h-full object-cover"
                />
                </div>
            <p className="text-lg font-bold text-gray-900 mb-1">Theresa Webb</p>
            <p className="text-sm font-semibold text-[#22B286] mb-2">
              Application Support Analyst Lead
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Former co-founder of OpenDoor, now leading Spotify and Crunchbase.
            </p>
            <div className="flex space-x-3 mt-auto">
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center text-center p-4 bg-gray-50">
            <div className="w-20 h-20 rounded-full bg-gray-200 mb-4 overflow-hidden border-2 border-white shadow-md">
            <img
            src={courtneyImg}
            alt="Courtney Henry"
            className="w-full h-full object-cover object-center"
            />
            </div>
            <p className="text-lg font-bold text-gray-900 mb-1">Courtney Henry</p>
            <p className="text-sm font-semibold text-[#22B286] mb-2">
              Senior Marketing Analyst and Planning
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Lead engineering teams at Signal, formerly at Microsoft and Teams.
            </p>
            <div className="flex space-x-3 mt-auto">
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center text-center p-4 bg-gray-50">
            <div className="w-20 h-20 rounded-full bg-gray-200 mb-4 overflow-hidden border-2 border-white shadow-md">
              <img
              src={albertImg}
              alt="Albert Flores"
              className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="text-lg font-bold text-gray-900 mb-1">Albert Flores</p>
            <p className="text-sm font-semibold text-[#22B286] mb-2">
              Senior Educator
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Former at Microsoft, Lambda School, and On-Deck.
            </p>
            <div className="flex space-x-3 mt-auto">
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col items-center text-center p-4 bg-gray-50">
            <div className="w-20 h-20 rounded-full bg-gray-200 mb-4 overflow-hidden border-2 border-white shadow-md">
              <img
              src={marvinImg}
              alt="Marvin McKinney"
              className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="text-lg font-bold text-gray-900 mb-1">Marvin McKinney</p>
            <p className="text-sm font-semibold text-[#22B286] mb-2">
              Co-op Senior Architect & Operations Manager
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Former foreman at Sam for Microsoft, Meta, and PreScript.
            </p>
            <div className="flex space-x-3 mt-auto">
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="#" className="text-gray-500 hover:text-green-700">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MeetHeroes;
