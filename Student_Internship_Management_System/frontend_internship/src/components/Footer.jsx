import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary-400 text-gray-300 py-3 mt-auto z-10 relative text-sm">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-2">
        <div>
          <h4 className="text-white text-base font-bold mb-2">Menu</h4>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:text-primary-100 transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary-100 transition-colors">About us</Link></li>
            <li><Link to="#" className="hover:text-primary-100 transition-colors cursor-pointer">Our Clients</Link></li>
            <li><Link to="/contact" className="hover:text-primary-100 transition-colors">Contact us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-base font-bold mb-2">Services</h4>
          <ul className="space-y-1">
            <li>Intern Assignment Tracking</li>
            <li>Digital Weekly Reporting</li>
            <li>Student Supervision</li>
            <li>Admin & Metric Dashboards</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-base font-bold mb-2">Get in touch</h4>
          <ul className="space-y-1">
            <li>+250 78 866 76 09</li>
            <li>+250 78 866 76 09</li>
            <li><a href="mailto:info@kigalitraining.ac.rw" className="hover:text-primary-100 transition-colors">Send an email</a></li>
            <li><button className="text-primary-100 font-medium hover:text-white transition-colors mt-1 bg-white/10 px-2 py-1 flex rounded-lg">Book Now!</button></li>
          </ul>
        </div>
      </div>
      <div className="mt-4 pt-2 border-t border-gray-700 text-center text-xs">
        <p>Copyright © {new Date().getFullYear()} | ESSJT Internship Management System – All Rights Reserved</p>
      </div>
    </footer>
  );
}
