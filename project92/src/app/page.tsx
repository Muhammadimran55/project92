import Image from 'next/image'
import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="grid md:grid-cols-2 gap-12 items-center px-6 md:px-12 py-16 max-w-7xl mx-auto">
        
        {/* Text Section */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Elevate Your Web Presence with Clean & Modern Design
          </h1>
          <p className="text-gray-700 text-lg mb-8">
            We build fast, responsive, and user-friendly web experiences using the latest technologies like Next.js and Tailwind CSS.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition"
          >
            Get in Touch
          </a>
        </div>

        {/* Image Section */}
        <div className="relative w-full h-80 md:h-[400px]">
          <Image
            src="/web.jpg"
            alt="Web Design"
            layout="fill"
            objectFit="cover"
            className="rounded-lg shadow-lg"
          />
        </div>
        
      </div>
    </div>
  )
}

export default Home
