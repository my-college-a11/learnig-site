import React from "react";
import locationImage from "../assets/images/location.png";

const ContactUs = () => {
  const tealColor = "text-teal-600";
  const tealBg = "bg-teal-600 hover:bg-teal-700";

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card */}
        <div className="bg-white p-8 sm:p-12 lg:p-16 rounded-xl shadow-xl border border-gray-200">
          
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-[#20B486] mb-2">
              CONTACT US
            </h2>
            <h3 className="text-xl font-semibold text-gray-900">
              Leave us a message
            </h3>
          </div>

          {/* Form and Info Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div>
              <form className="space-y-6">
                
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="First_Name Last_Name"
                    className="mt-1 block w-4/5 px-4 py-3 border border-gray-300 rounded-lg shadow-sm 
                               focus:ring-teal-500 focus:border-teal-500 text-sm placeholder-gray-400"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Email Address"
                    className="mt-1 block w-4/5 px-4 py-3 border border-gray-300 rounded-lg shadow-sm 
                               focus:ring-teal-500 focus:border-teal-500 text-sm placeholder-gray-400"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    placeholder="Your Message"
                    className="mt-1 block w-4/5 px-4 py-3 border border-gray-300 rounded-lg shadow-sm 
                               focus:ring-teal-500 focus:border-teal-500 text-sm placeholder-gray-400"
                  ></textarea>
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  className={`w-full md:w-40 px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white ${tealBg} shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-150 ease-in-out`}
                >
                  Send
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              
              {/* Address Section */}
              <div className="text-gray-600 text-base space-y-3">
                <h4 className="font-semibold text-lg text-gray-800">Weekend UX</h4>
                <p>
                  B 3/73 Ground Floor Double Story Ramesh Nagar, Near Raja Garden Chowk, Delhi, 110015
                </p>
                <p className="font-medium text-gray-800">+91 9599272754</p>

                {/* Email */}
                <p>
                  <a href="mailto:hello@info.com.ng" className={`${tealColor} hover:underline`}>
                    hello@info.com.ng
                  </a>
                </p>

                {/* Social Icons */}
                <div className="flex space-x-4 pt-3">
                  {/* YouTube */}
                  <svg xmlns="http://www.w3.org/2000/svg" 
                       className="h-6 w-6 text-black cursor-pointer hover:text-[#FF0000] transition-colors" 
                       viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10 15l5.19-3L10 9v6zm12-3c0-1.7-.15-3.07-.43-4.1-.23-.86-.91-1.54-1.77-1.77C18.77 6 12 6 12 6s-6.77 0-7.8.13c-.86.23-1.54.91-1.77 1.77C2.15 8.93 2 10.3 2 12s.15 3.07.43 4.1c.23.86.91 1.54 1.77 1.77C5.23 18 12 18 12 18s6.77 0 7.8-.13c.86-.23 1.54-.91 1.77-1.77.28-1.03.43-2.4.43-4.1z" />
                  </svg>

                  {/* Instagram */}
                  <svg xmlns="http://www.w3.org/2000/svg"
                       className="h-6 w-6 text-black cursor-pointer hover:text-[#E1306C] transition-colors"
                       viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 4a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.8-.9a1 1 0 11-2 0 1 1 0 012 0z"/>
                  </svg>

                  {/* Facebook */}
                  <svg xmlns="http://www.w3.org/2000/svg"
                       className="h-6 w-6 text-black cursor-pointer hover:text-[#1877F2] transition-colors"
                       viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.3.2 2.3.2v2.6h-1.3c-1.3 0-1.7.8-1.7 1.6V12H17l-.5 3h-2.6v7A10 10 0 0022 12z" />
                  </svg>

                  {/* Twitter */}
                  <svg xmlns="http://www.w3.org/2000/svg"
                       className="h-6 w-6 text-black cursor-pointer hover:text-[#1DA1F2] transition-colors"
                       viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.73 1.05 4.28 4.28 0 00-7.3 3.9 12.15 12.15 0 01-8.82-4.47 4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.98A8.58 8.58 0 012 19.54a12.08 12.08 0 006.56 1.92c7.87 0 12.18-6.52 12.18-12.18 0-.19 0-.38-.01-.57A8.6 8.6 0 0022.46 6z"/>
                  </svg>
                </div>
              </div>

              {/* Image */}
              <div className="w-full h-64 rounded-lg overflow-hidden border border-gray-200">
                <img 
                  src={locationImage} 
                  alt="Contact visual" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
