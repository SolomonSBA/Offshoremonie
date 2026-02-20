import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540]">
      <div className="text-center px-8 py-16 max-w-md">
        <h1 className="text-8xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-gray-300 mb-8">Page not found</p>
        <p className="text-gray-400 mb-10">The page you're looking for doesn't exist or has been moved.</p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
