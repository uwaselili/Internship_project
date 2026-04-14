import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] flex flex-col font-sans">
      <Navbar />
      <div className="pt-20 pb-4 px-4 max-w-3xl mx-auto flex-grow w-full">
        {/* Title Section Ultra-Minimized */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-primary-300 border-b-2 border-primary-100 inline-block pb-0.5">Contact</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-1">
          {/* Get in Touch Form - Ultra-Minimized */}
          <div className="glass-card p-4 shadow-sm border border-white/40" style={{ borderRadius: '8px', background: 'rgba(255,255,255,0.95)' }}>
            <h2 className="text-lg font-bold text-primary-400 mb-2">Get in Touch</h2>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-0.5">Name</label>
                <input type="text" className="w-full px-2 py-1.5 text-xs rounded border border-gray-300 focus:ring-1 focus:ring-primary-100 outline-none transition" placeholder="Name" />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-0.5">Email</label>
                <input type="email" className="w-full px-2 py-1.5 text-xs rounded border border-gray-300 focus:ring-1 focus:ring-primary-100 outline-none transition" placeholder="Email" />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-0.5">Message</label>
                <textarea rows="2" className="w-full px-2 py-1.5 text-xs rounded border border-gray-300 focus:ring-1 focus:ring-primary-100 outline-none transition" placeholder="Message"></textarea>
              </div>
              <button className="w-full bg-primary-100 text-white font-bold py-1.5 text-xs rounded hover:bg-primary-200 transition-colors shadow-sm">
                Send
              </button>
            </form>
          </div>
          
          {/* Contact Information - Ultra-Minimized */}
          <div className="flex flex-col justify-center space-y-3 bg-primary-400 p-4 rounded-lg text-white shadow-sm relative overflow-hidden text-center items-center">
             <div className="absolute inset-0 flex items-center justify-center opacity-10 text-6xl font-black pointer-events-none">ESSJT</div>
             <div className="relative z-10 w-full flex flex-col items-center">
               <h3 className="text-base font-bold text-primary-100 mb-1">Information</h3>
               <p className="text-[10px] text-gray-300 mb-3 px-1">
                 Reach out to our campus details.
               </p>
               <div className="space-y-2 text-gray-200 w-full text-xs">
                 <div className="flex flex-col items-center">
                   <span className="text-gray-400 text-[9px] uppercase tracking-tighter">Location</span>
                   <span className="font-medium scale-90">📍 Nyarugenge, Saint Famille</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <span className="text-gray-401 text-[10px] uppercase tracking-tighter">Phone</span>
                   <span className="font-medium scale-90">📞 +250 788 123 456</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <span className="text-gray-400 text-[9px] uppercase tracking-tighter">Email</span>
                   <span className="font-medium scale-90">✉️ info@kigalitraining.ac.rw</span>
                 </div>
               </div>
             </div>
          </div>
        </div>

        {/* Map Section - Ultra-Minimized */}
        <div className="mt-6 rounded-lg overflow-hidden shadow-sm border border-white/40 h-48 w-full relative">
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight="0" 
            marginWidth="0" 
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Saint%20Famille,%20Nyarugenge,%20Kigali+(ESSJT%20Internship%20Management)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            title="ESSJT Location Map"
          ></iframe>
        </div>
      </div>
      <Footer />
    </div>
  );
}
