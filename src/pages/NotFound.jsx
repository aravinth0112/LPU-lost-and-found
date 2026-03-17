import { Link } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
      <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
        <Search className="w-12 h-12" />
      </div>
      <h1 className="text-6xl font-extrabold text-secondary mb-4">404</h1>
      <h2 className="text-2xl font-bold text-secondary mb-6">Oops! Page not found.</h2>
      <p className="text-secondary opacity-60 max-w-md mb-10 leading-relaxed">
        We couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <Link to="/" className="btn btn-primary px-8">
        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
