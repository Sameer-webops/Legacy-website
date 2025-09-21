import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FeaturePanel = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 1,
      title: "AeroFest",
      description:
        "Get comprehensive insights into your business performance with real-time data visualization and reporting tools.",
      imageUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      introText:
        "Where Boeing-level innovation meets thrilling piloting challenges—unleashing skills, robots, and sky-high excitement.",
    },
    {
      id: 2,
      title: "B-Events",
      description:
        "Seamlessly coordinate with your team members across different projects and workflows in real-time.",
      imageUrl:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
      introText:
        "Shaastra’s hub for business brilliance—where marketing, finance, and strategy meet to spark ideas beyond engineering.",
    },
    {
      id: 3,
      title: "Biogen",
      description:
        "Streamline your processes with intelligent automation that adapts to your unique business requirements.",
      imageUrl:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop",
      introText:
        "Shaastra’s hub for business brilliance—where marketing, finance, and strategy meet to spark ideas beyond engineering.",
    },
    {
      id: 4,
      title: "Coding and Logic",
      description:
        "Manage customer relationships and track all interactions with comprehensive CRM functionality.",
      imageUrl:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
      introText:
        "Build stronger customer relationships with integrated management tools that track every interaction and opportunity.",
    },
    {
      id: 5,
      title: "D&B",
      description:
        "Protect your data with enterprise-grade security measures and automated compliance monitoring.",
      imageUrl:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      introText:
        "Secure your business with enterprise-level protection that ensures data safety and regulatory compliance.",
    },
    {
      id: 6,
      title: "ElecFest",
      description:
        "Access all platform features on-the-go with native mobile applications and responsive design.",
      imageUrl:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
      introText:
        "Take your business mobile with seamless app integration that works perfectly across all devices and platforms.",
    },
    {
      id: 7,
      title: "Ignite",
      description:
        "Leverage artificial intelligence to predict trends, analyze patterns, and optimize business strategies.",
      imageUrl:
        "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400&h=300&fit=crop",
      introText:
        "Harness the power of AI for smarter business decisions with predictive analytics and intelligent recommendations.",
    },
    {
      id: 8,
      title: "Cloud Infrastructure",
      description:
        "Scale effortlessly with robust cloud infrastructure that automatically grows with your business needs.",
      imageUrl:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
      introText:
        "Scale without limits using our cloud-first architecture that adapts to your growing business requirements.",
    },
  ];

  const [selectedFeature, setSelectedFeature] = useState(features[0]);

  const handleLearnMore = () => {
    navigate(`/details/${selectedFeature.id}`);
  };

  return (
    <div className="h-screen bg-gray-900 text-white flex flex-col md:flex-row">
      {/* Left Section - Dynamic Content Display */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-10 md:border-r border-gray-700">
        <div className="max-w-lg w-full space-y-6 text-left">
          <h2 className="text-6xl font-bold text-white">
              {selectedFeature.title}
            </h2>
          {/* Image */}
          <div className="relative overflow-hidden rounded-xl shadow-2xl">
            <img
              src={selectedFeature.imageUrl}
              alt={selectedFeature.title}
              className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>

          {/* Introduction Text */}
          <div className="space-y-3">
            {/* <h2 className="text-2xl font-bold text-white">
              {selectedFeature.title}
            </h2> */}
            <p className="text-gray-300 text-lg leading-relaxed">
              {selectedFeature.introText}
            </p>
          </div>

          {/* Learn More Button */}
          <button
            onClick={handleLearnMore}
            className="inline-flex items-center justify-center px-8 py-3 bg-[#FCA311] hover:bg-[#4f3408] text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50 shadow-lg hover:shadow-xl"
          >
            <span>Learn More</span>
            <svg
              className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Right Section - Scrollable Feature Boxes */}
      <div
        className="w-full md:w-1/2 overflow-y-auto h-screen scroll-smooth"
        style={{
          scrollBehavior: "smooth",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "thin",
          scrollbarColor: "#374151 #1f2937",
        }}
      >
        <div className="divide-y divide-gray-700">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`p-8 cursor-pointer transition-all duration-300 hover:bg-gray-700 min-h-[25vh] flex items-center ${
                selectedFeature.id === feature.id
                  ? "bg-[#aa7e36] text-white"
                  : "bg-transparent text-gray-300"
              }`}
              onClick={() => setSelectedFeature(feature)}
            >
              <div className="w-full">
                <div className="flex items-center justify-between mb-3">
                  <h3
                    className={`text-xl font-semibold ${
                      selectedFeature.id === feature.id
                        ? "text-white"
                        : "text-gray-200"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  {/* Selection Indicator */}
                  {selectedFeature.id === feature.id && (
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  )}
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    selectedFeature.id === feature.id
                      ? "text-blue-100"
                      : "text-gray-400"
                  }`}
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturePanel;
