const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">About Us</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Nonprofit Digital Mentor is dedicated to creating positive change in communities through 
            healthcare, education, food security, and social empowerment initiatives. We believe in 
            building a better future for everyone through compassion, collaboration, and sustainable action.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our organization works tirelessly to bridge the gap between those in need and the resources 
            that can help them thrive. Through our various programs and partnerships, we've been able to 
            make a meaningful impact in countless lives.
          </p>
        </div>

        <div className="bg-gradient-to-r from-slate-800 to-blue-900 rounded-lg shadow-md p-8 mb-8 text-white">
          <h2 className="text-2xl font-semibold mb-6">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-sm opacity-90">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-sm opacity-90">Events Conducted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-sm opacity-90">Partners</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-sm opacity-90">Years of Service</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-orange-500 mb-2">
                <i className="bi bi-heart-fill mr-2"></i>Compassion
              </h3>
              <p className="text-gray-600">
                We approach every individual and situation with empathy and understanding.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-500 mb-2">
                <i className="bi bi-people-fill mr-2"></i>Community
              </h3>
              <p className="text-gray-600">
                We believe in the power of community and working together for the greater good.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-500 mb-2">
                <i className="bi bi-shield-check mr-2"></i>Integrity
              </h3>
              <p className="text-gray-600">
                We maintain the highest standards of honesty and transparency in all our operations.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-500 mb-2">
                <i className="bi bi-graph-up-arrow mr-2"></i>Impact
              </h3>
              <p className="text-gray-600">
                We focus on creating measurable, sustainable change in the communities we serve.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Get Involved</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            There are many ways you can support our mission and make a difference in your community:
          </p>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <i className="bi bi-check-circle-fill text-orange-500 mr-3 mt-1"></i>
              <span>Volunteer at our events and programs</span>
            </li>
            <li className="flex items-start">
              <i className="bi bi-check-circle-fill text-orange-500 mr-3 mt-1"></i>
              <span>Make a donation to support our initiatives</span>
            </li>
            <li className="flex items-start">
              <i className="bi bi-check-circle-fill text-orange-500 mr-3 mt-1"></i>
              <span>Partner with us to expand our reach</span>
            </li>
            <li className="flex items-start">
              <i className="bi bi-check-circle-fill text-orange-500 mr-3 mt-1"></i>
              <span>Spread awareness about our cause</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
