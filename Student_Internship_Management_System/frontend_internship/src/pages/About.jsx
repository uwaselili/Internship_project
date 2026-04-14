import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] flex flex-col">
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto flex-grow w-full">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-300 border-b-4 border-primary-100 inline-block pb-2">About Us</h1>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
             Welcome to the Student Internship Management System! Our goal is to make managing your academic requirements simple and stress-free.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mt-6">
          {/* Mission Card - Blue (#2992C2) */}
          <div className="flex flex-col justify-center bg-[#2992C2] p-10 rounded-2xl text-white shadow-xl relative overflow-hidden text-center items-center">
             <div className="absolute inset-0 flex items-center justify-center opacity-10 text-8xl font-black pointer-events-none">ESSJT</div>
             <div className="relative z-10 w-full flex flex-col items-center">
               <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">🎯 Our Mission</h2>
               <p className="text-lg text-white/90 leading-relaxed font-medium">
                 To replace inefficient manual tracking with an elegant, scalable, and beautifully designed digital workflow utilizing our standardized system.
               </p>
             </div>
          </div>
          
          {/* Vision Card - Darker Blue (#154961) */}
          <div className="flex flex-col justify-center bg-[#154961] p-10 rounded-2xl text-white shadow-xl relative overflow-hidden text-center items-center">
             <div className="absolute inset-0 flex items-center justify-center opacity-10 text-8xl font-black pointer-events-none">ESSJT</div>
             <div className="relative z-10 w-full flex flex-col items-center">
               <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">💡 Our Vision</h2>
               <p className="text-lg text-white/90 leading-relaxed font-medium">
                 Empowering administrators and students alike through state-of-the-art technologies that foster open communication and transparent metric tracking.
               </p>
             </div>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
