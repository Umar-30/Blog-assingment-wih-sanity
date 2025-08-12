import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <header className="bg-yellow-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-mono font-bold tracking-wide mb-2 sm:mb-0">
          TAJ Blogs
        </div>

        {/* Navigation */}
        <nav className="flex gap-6 text-lg font-mono">
          <Link href="/" className="hover:text-yellow-200 transition-colors">
            HOME
          </Link>
          <Link href="/blogs" className="hover:text-yellow-200 transition-colors">
            BLOGS
          </Link>
          <Link href="/aboutUs" className="hover:text-yellow-200 transition-colors">
            ABOUT US
          </Link>
        </nav>

      </div>
    </header>
  )
}

export default Header
