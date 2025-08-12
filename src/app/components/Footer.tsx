import Link from 'next/link'
import React from 'react'
import { FaFacebookSquare, FaGithub, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-yellow-700 text-white py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-center justify-between gap-6">
        
        {/* Left Side - Copyright */}
        <div className="text-sm sm:text-base text-center md:text-left font-serif">
          &copy; {new Date().getFullYear()} All rights reserved — 
          <span className="font-bold"> Shagufta Zakir</span>
        </div>

        {/* Right Side - Social Icons */}
        <div className="flex gap-6 text-xl sm:text-2xl">
          <Link href="https://github.com/Umar-30" target="_blank" className="hover:text-gray-200 transition-colors">
            <FaGithub />
          </Link>
          <Link href="https://www.linkedin.com/in/shagufta-zakir-0b1a4b1b6/" target="_blank" className="hover:text-gray-200 transition-colors">
            <FaLinkedin />
          </Link>
          <Link href="https://www.facebook.com/shagufta.zakir.355" target="_blank" className="hover:text-gray-200 transition-colors">
            <FaFacebookSquare />
          </Link>
        </div>

      </div>
    </footer>
  )
}

export default Footer
