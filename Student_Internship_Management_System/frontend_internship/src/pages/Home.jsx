import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="h-screen bg-[#f4f6f8] relative overflow-hidden flex flex-col">
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <span className="text-3xl md:text-5xl font-black text-gray-300 opacity-20 whitespace-nowrap -rotate-12 select-none">
          ESSJT INTERNSHIP SYSTEM
        </span>
      </div>

      <div className="relative z-10 flex-grow flex flex-col h-full w-full">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center pt-16 px-4 w-full">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary-300 mb-4 tracking-tight">
              Smart <span className="text-primary-100">Internships</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-6">
              Streamline assignments, track your weekly reports, and manage students with ease.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/login" className="bg-primary-100 text-white font-medium py-3 px-6 text-sm rounded-lg shadow-lg hover:-translate-y-1 hover:shadow-xl hover:bg-primary-200 transition-all duration-300">
                Enter as Admin
              </Link>
              <Link to="/login" className="bg-white text-primary-300 font-medium py-3 px-6 text-sm rounded-lg shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border border-gray-200">
                Enter as Student
              </Link>
            </div>

            <div className="mt-6 text-sm text-gray-600 font-medium">
              Don't have an account? <Link to="/register" className="text-primary-100 hover:text-primary-200 hover:underline">Register here</Link>
            </div>
            
            <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-md mx-auto mt-8">
              Welcome to the ESSJT Internship System. A seamless platform built for administrators and students to efficiently track learning progress together.
            </p>


          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
