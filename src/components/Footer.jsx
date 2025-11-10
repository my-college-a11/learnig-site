import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// Social media icons (Brands)
import { 
    faFacebookF, 
    faTwitter, 
    faGithub, 
    faDribbble 
} from '@fortawesome/free-brands-svg-icons';
// Regular icons (Solid)
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'; 

const Footer = () => {
  return (
    // Main Footer Container
    <footer className="bg-[#0B1520] text-gray-300 py-8 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Grid Layout Adjustment */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-y-8 gap-x-6 mb-8 border-b border-gray-700 pb-8">
          
          {/* Column 1: Weekend Heading */}
          <div className="col-span-2 lg:col-span-3">
            <h2 className="text-3xl font-bold text-white mb-3">Weekend</h2> 
            <p className="text-sm leading-relaxed max-w-sm">
              Top learning experiences that create more <br/>
               talent in the world.
            </p>
          </div>

          {/* Column 2: Product Links */}
          <div className="col-span-1 lg:col-span-1">
            <h4 className="font-semibold text-gray-700 mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-white font-semibold transition-colors">Overview</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Features</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Solutions</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Tutorials</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Column 3: Company Links (Takes 1/7 column) */}
          <div className="col-span-1 lg:col-span-1">
            <h4 className="font-semibold text-gray-700 mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-white font-semibold transition-colors">About us</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Careers</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Press</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">News</a></li>
            </ul>
          </div>

          {/* Column 4: Social Links (Takes 1/7 column) */}
          <div className="col-span-1 lg:col-span-1">
            <h4 className="font-semibold text-gray-700 mb-4">Social</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-white font-semibold transition-colors">Twitter</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">GitHub</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Dribbble</a></li>
            </ul>
          </div>

          {/* Column 5: Legal Links (Takes 1/7 column) */}
          <div className="col-span-1 lg:col-span-1">
            <h4 className="font-semibold text-gray-700 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-white font-semibold transition-colors">Terms</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Privacy</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Cookies</a></li>
              <li><a href="#" className="text-white font-semibold transition-colors">Contact</a></li>
            </ul>
          </div>

        </div> {/* End of Top Section */}

        {/* Bottom Section: Copyright and Social Icons */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm font-semibold text-white pt-4"> {/* pt-4 shamil kiya gaya hai */}
          <p className="mb-4 md:mb-0 font-semibold">&copy; 2022 E-Circle. All rights reserved.</p>
          
          {/* Social Icons */}
          <div className="flex space-x-6">
            <a href="#" className=" text-[#98A2B3] transition-colors">
              <FontAwesomeIcon icon={faFacebookF} size="2x" />
            </a>
            <a href="#" className=" text-[#98A2B3] transition-colors">
              <FontAwesomeIcon icon={faTwitter} size="2x" />
            </a>
            <a href="#" className=" text-[#98A2B3] transition-colors">
              <FontAwesomeIcon icon={faGithub} size="2x" />
            </a>
            <a href="#" className=" text-[#98A2B3] transition-colors">
              <FontAwesomeIcon icon={faDribbble} size="2x" />
            </a>
            <a href="#" className=" text-[#98A2B3] transition-colors">
              <FontAwesomeIcon icon={faEnvelope} size="2x" />
            </a>
          </div>
        </div> {/* End of Bottom Section */}

      </div> {/* End of max-w-7xl */}
    </footer>
  );
};

export default Footer;