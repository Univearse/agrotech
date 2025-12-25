import Link from 'next/link';
import Image from 'next/image';

export default function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      {/* tomiwa: Navigation container with responsive padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* tomiwa: Logo and brand name */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=40&h=40&fit=crop&crop=center"
              alt="AgroTech Platform"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-xl font-bold text-navy-900">
              Food Aggregator
            </span>
          </Link>

          {/* tomiwa: Navigation links */}
          <div className="flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-navy-900 font-medium transition-colors duration-200"
            >
              Home
            </Link>
            <Link 
              href="/agent-registration" 
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              Become an Agent
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
