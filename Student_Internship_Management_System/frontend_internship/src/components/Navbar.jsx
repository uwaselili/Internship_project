import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;

  return (
    <nav className="bg-primary-400 text-white shadow-xl fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-wider text-primary-100 flex items-center gap-2">
              <span className="text-success">ESSJT</span> {formattedDate}
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/" className="hover:text-primary-100 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-primary-100 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-primary-100 transition-colors">Contact</Link>
            
            {user ? (
              <div className="flex items-center space-x-4 ml-4 border-l border-gray-600 pl-4">
                <Link to={user.role === 'admin' ? '/admin' : '/student'} className="text-sm font-semibold py-2 px-4 bg-primary-100 rounded-lg hover:bg-primary-200 transition-colors">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="text-sm border border-error text-error py-2 px-4 rounded-lg hover:bg-error hover:text-white transition-colors">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4 ml-4 border-l border-gray-600 pl-4">
                <Link to="/login" className="hover:text-primary-100 transition-colors">Login</Link>
                <Link to="/register" className="bg-primary-100 text-white px-4 py-2 rounded-lg hover:bg-primary-200 transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
