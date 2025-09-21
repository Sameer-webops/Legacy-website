import React from 'react';
import BackgroundVideo from "./BackgroundVideo";

const IntroSection = () => {
  return (
//       <BackgroundVideo>
//        <div className="h-screen text-white">
//       <div className="container mx-auto px-6 h-full">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full items-center">
          
//           {/* Left Section - Text Content */}
//           <div className="space-y-6 ml-6">
            
//             {/* Technology Label */}
//             <div className="flex items-center space-x-2">
//               <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
//               <span className="text-[#FCA311] text-sm font-medium tracking-wide uppercase">
//                 Events and Workshops
//               </span>
//             </div>
            
//             {/* Main Headline */}
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
//               Bringing Innovation 
//               <br />
//               Alive With
//               <br />
//               Events and Workshops <span className="text-[#FCA311]">Shaastra-26</span>
//             </h1>
            
//             {/* Subtext */}
//             <p className="text-gray-400 text-lg md:text-xl max-w-md">
//               Discover, collaborate, and create—your journey starts here.
// Workshops that fuel skills, confidence, and endless connections.
//             </p>
            
//             {/* Scroll Indicator */}
//             <div className="flex items-center space-x-2 pt-4">
//               <div className="text-gray-500">↓</div>
//               <span className="text-sm text-gray-500 uppercase tracking-wide">
//                 Scroll
//               </span>
//             </div>
            
//           </div>
          
//           {/* Right Section - Placeholder */}
//           <div className="flex justify-center items-center">

//             {/* <div className="h-full w-1/2">
//               <img src="intro2.png" alt="error" className='w-full h-full '/>
//             </div> */}
            
//           </div>
          
//         </div>
//       </div>
//     </div>
//     </BackgroundVideo>
    <div className="h-screen bg-gradient-to-b from-[#0f0f1c] to-[#1a1a2e] text-white">
      <div className="container mx-auto px-6 h-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full items-center">
          
          {/* Left Section - Text Content */}
          <div className="space-y-6 ml-6">
            
            {/* Technology Label */}
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-[#FCA311] rounded-full"></div>
              <span className="text-[#FCA311] text-sm font-medium tracking-wide uppercase">
                Events and Workshops
              </span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Bringing Innovation 
              <br />
              Alive With
              <br />
              Events and Workshops <span className="text-[#FCA311]">Shaastra-26</span>
            </h1>
            
            {/* Subtext */}
            <p className="text-gray-400 text-lg md:text-xl max-w-md">
              Discover, collaborate, and create—your journey starts here.
Workshops that fuel skills, confidence, and endless connections.
            </p>
            
            {/* Scroll Indicator */}
            <div className="flex items-center space-x-2 pt-4">
              <div className="text-gray-500">↓</div>
              <span className="text-sm text-gray-500 uppercase tracking-wide">
                Scroll
              </span>
            </div>
            
          </div>
          
          {/* Right Section - Placeholder */}
          <div className="flex justify-center items-center">

            {/* <div className="h-full w-1/2">
              <img src="" alt="error" className='w-full h-full '/>
            </div> */}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroSection;