import React from 'react';
import ReadMoreText from './ReadMoreText';

const Benefits = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-wider text-teal-600 mb-2">Our Benefits</p>
          <h2 className="text-4xl sm:text-5xl font-semibold text-gray-900 mb-4 leading-tight">
            By Joining <span className="text-teal-600">WEEKENS UX Platform</span>,<br />
            One Can Avail a Lot Of Benefits.
          </h2>
          <p className="text-md text-gray-900 mt-4">
            Install our top-rated dropshipping app to your e-commerce site and get <br />
            access to US Suppliers, AliExpress vendors, and the best.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8 bg-white rounded-lg">
          
          {/* Card 1 */}
          <div className="p-8 bg-white h-full flex flex-col justify-start rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <p className="text-3xl font-semibold text-teal-500 mb-4">01</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">Standardization</h3>
            <ReadMoreText>
              When working in a global workplace, it's often difficult to gauge learners' training experiences,
              which are crucial for maintaining quality and consistency across all geographical locations and teams.
              Standardized training ensures everyone is on the same page, regardless of where they are located.
            </ReadMoreText>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white h-full flex flex-col justify-start rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <p className="text-3xl font-semibold text-teal-500 mb-4">02</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">Reduced Costs</h3>
            <ReadMoreText>
              With Weekend UX, there's no cost to reproduce materials and, thanks to mobile learning and microlearning techniques,
              your overhead expenses for training are significantly minimized. No need for physical printouts or travel expenses for instructors and learners.
            </ReadMoreText>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white h-full flex flex-col justify-start rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <p className="text-3xl font-semibold text-teal-500 mb-4">03</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">More Customization</h3>
            <ReadMoreText>
              Just like learners aren't one-size-fits-all, learning is not a one-size-fits-all experience.
              By using different custom modules and pathways, the education can be highly personalized to fit individual roles,
              skills gaps, and learning speeds, leading to better engagement and results.
            </ReadMoreText>
          </div>

          {/* Card 4 */}
          <div className="p-8 bg-white h-full flex flex-col justify-start rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <p className="text-3xl font-semibold text-teal-500 mb-4">04</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">Affordable Pricing</h3>
            <ReadMoreText>
              Affordable Pricing makes quality education accessible. Unlike traditional training models that involve hefty costs
              for venues, travel, and material printing, our digital platform offers a cost-effective solution
              without compromising the quality of the content delivered.
            </ReadMoreText>
          </div>

          {/* Card 5 */}
          <div className="p-8 bg-white h-full flex flex-col justify-start rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <p className="text-3xl font-semibold text-teal-500 mb-4">05</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">Learner Satisfaction</h3>
            <ReadMoreText>
              If you really want students to retain what they learn, you'll need to aim for high satisfaction rates.
              Bad user experience or irrelevant content leads to poor results. Our focus on engaging and relevant content
              ensures a positive and fulfilling learning experience.
            </ReadMoreText>
          </div>

          {/* Card 6 */}
          <div className="p-8 bg-white h-full flex flex-col justify-start rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <p className="text-3xl font-semibold text-teal-500 mb-4">06</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">Multimedia Materials</h3>
            <ReadMoreText>
              One of the main reasons why custom eLearning is effective is that it's the perfect delivery method for rich multimedia.
              This includes videos, interactive quizzes, and simulations, which cater to different learning styles
              and significantly enhance content retention.
            </ReadMoreText>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Benefits;
