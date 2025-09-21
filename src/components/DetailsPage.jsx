import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Feature data (could be moved to a shared data file)
  const featureData = {
    1: { 
      title: "Advanced Analytics Dashboard", 
      content: "Comprehensive analytics platform with real-time insights, customizable dashboards, and advanced reporting capabilities that help you make data-driven decisions.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop"
    },
    2: { 
      title: "Team Collaboration Hub", 
      content: "Integrated communication and project management tools that enable seamless teamwork across departments and time zones with real-time collaboration features.",
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop"
    },
    3: { 
      title: "Automated Workflow Engine", 
      content: "Smart automation tools that eliminate repetitive tasks, streamline processes, and boost team productivity through intelligent workflow optimization.",
      imageUrl: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=400&fit=crop"
    },
    4: { 
      title: "Customer Management System", 
      content: "Complete CRM functionality to manage customer relationships, track interactions, monitor sales pipelines, and improve customer satisfaction rates.",
      imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=400&fit=crop"
    },
    5: { 
      title: "Security & Compliance Suite", 
      content: "Enterprise-grade security with automated compliance monitoring, data encryption, access controls, and comprehensive audit trails for regulatory requirements.",
      imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop"
    },
    6: { 
      title: "Mobile App Integration", 
      content: "Native mobile applications with cross-platform compatibility, offline functionality, and responsive design that works perfectly on any device.",
      imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop"
    },
    7: { 
      title: "AI-Powered Insights", 
      content: "Machine learning algorithms for predictive analytics, pattern recognition, intelligent recommendations, and automated decision-making processes.",
      imageUrl: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop"
    },
    8: { 
      title: "Cloud Infrastructure", 
      content: "Scalable cloud architecture with auto-scaling capabilities, high availability, disaster recovery, and global content delivery networks.",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
    }
  };

  const currentFeature = featureData[id] || featureData[1];

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="mb-8 inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-300"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Features
        </button>

        {/* Main Content */}
        <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              {currentFeature.title}
            </h1>
            <div className="w-24 h-1 bg-blue-500 rounded"></div>
          </div>
          
          {/* Hero Image */}
          <div className="mb-8">
            <img
              src={currentFeature.imageUrl}
              alt={currentFeature.title}
              className="w-full h-80 object-cover rounded-lg shadow-lg"
            />
          </div>
          
          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {currentFeature.content}
            </p>
            
            {/* Feature Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-blue-400">Key Features</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Real-time data processing
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Advanced security protocols
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Scalable architecture
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    24/7 support included
                  </li>
                </ul>
              </div>
              
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-green-400">Benefits</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Increased productivity
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Cost reduction
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Better decision making
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Enhanced user experience
                  </li>
                </ul>
              </div>

              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-purple-400">Technical Specs</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    Cloud-native deployment
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    API-first architecture
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    Multi-platform support
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    Enterprise-grade security
                  </li>
                </ul>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 pt-8 border-t border-gray-700 text-center">
              <div className="space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Get Started
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300">
                  Schedule Demo
                </button>
                <button 
                  onClick={() => navigate('/')}
                  className="bg-transparent border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
                >
                  View All Features
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;