import React from "react";

export default function CompanyPage() {
  return (
    <div className="text-center mt-10 px-4">
      {/* Main Title */}
      <h1 className="text-4xl font-extrabold text-yellow-400 mb-10">
        Best Companies of Artificial Intelligence in World
      </h1>

      {/* Mantech Section */}
      <h2 className="text-3xl font-bold text-red-600 mb-4">Mantech Company</h2>
      <div className="w-40 h-40 bg-gray-300 mx-auto rounded-xl flex items-center justify-center text-gray-600 mb-10">
         <img
          src="tt.png"
          alt="Shoaib profile placeholder"
          className="w-200 h-30 object-cover"
        />
      </div>

      {/* Google Section */}
      <h2 className="text-3xl font-bold text-blue-500 mb-4">Google</h2>
      <div className="w-40 h-40 bg-gray-300 mx-auto rounded-xl flex items-center justify-center text-gray-600 mb-10">
          <img
          src="adb.png"
          alt="Shoaib profile placeholder"
          className="w-100 h-45 object-cover"
        />
      </div>

      {/* Microsoft Section */}
      <h2 className="text-3xl font-bold text-green-600 mb-4">Microsoft Company</h2>
      <div className="w-40 h-40 bg-gray-300 mx-auto rounded-xl flex items-center justify-center text-gray-600 mb-10">
         <img
          src="bcc.png"
          alt="Shoaib profile placeholder"
          className="w-40 h-30 object-cover"
        />
      </div>

      {/* Four Side-by-Side Pictures */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 mb-10">
        <div className="w-full h-40 bg-gray-300 rounded-xl flex items-center justify-center text-gray-600">
           <img
          src="pak2.png"
          alt="Shoaib profile placeholder"
          className="w-100 h-45 object-cover"
        />
        </div>
        <div className="w-full h-40 bg-gray-300 rounded-xl flex items-center justify-center text-gray-600">
           <img
          src="china1.png"
          alt="Shoaib profile placeholder"
          className="w-100 h-45 object-cover"
        />
        </div>
        <div className="w-full h-40 bg-gray-300 rounded-xl flex items-center justify-center text-gray-600">
           <img
          src="china2.png"
          alt="Shoaib profile placeholder"
          className="w-100 h-40 object-cover"
        />
        </div>
        <div className="w-full h-45 bg-gray-300 rounded-xl flex items-center justify-center text-gray-600">
           <img
          src="ame1.png"
          alt="Shoaib profile placeholder"
          className="w-100 h-45 object-cover"
        />
        </div>
      </div>

      {/* Agents Section */}
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Agents of Shoaib Hassan</h2>

      {/* Shoaib Picture in Circle */}
      <div className="w-40 h-40 mx-auto rounded-full bg-gray-300 flex items-center justify-center text-gray-600 mb-6">
         <img
          src="sob.jpg"
          alt="Shoaib profile placeholder"
          className="w-20 h-35 object-cover"
        />
      </div>

      {/* Description */}
      <p className="text-lg font-semibold mb-4">
        Shoaib Hassan is expert in Artificial Intelligence.
      </p>

      {/* Introduction (4 Lines) */}
      <p className="max-w-2xl mx-auto text-gray-700 leading-relaxed">
        He is a passionate developer and researcher in the field of modern AI technologies.  
        Shoaib has been working on various machine learning and chatbot projects.  
        His expertise includes neural networks, automation systems, and smart web apps.  
        He aims to make Artificial Intelligence accessible and beneficial for everyone.
      </p>
    </div>
  );
}
