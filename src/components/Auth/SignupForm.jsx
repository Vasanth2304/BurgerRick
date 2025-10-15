
import { useState } from "react";
import { Mail, Lock, User } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { signUpStore } from "../../services/auth";
import { useStore } from "../../store/useStore";
import toast from "react-hot-toast";

const SignupForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { setUser } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    
    setError("");
    setLoading(true);
    
    const { user, error: authError } = await signUpStore(email, password, name, 'staff');
    
    if (user) {
      const userData = { userType: 'store', role: 'staff', displayName: name, email };
      setUser(user, userData);
      toast.success("Store account created successfully!");
      navigate("/dashboard");
    } else {
      setError(authError);
      toast.error("Account creation failed. Please try again.");
    }
    
    setLoading(false);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">BurgerRick</h1>
        <p className="text-gray-600 mt-2">Create your account</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <div className="relative">
            <input
              type="text"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
            />
            <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
          <div className="relative">
            <input
              type="email"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
            />
            <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
          <div className="relative">
            <input
              type="password"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              autoComplete="new-password"
            />
            <Lock className="absolute left-4 top-3.5 text-gray-400" size={20} />
          </div>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}
        
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 disabled:from-green-400 disabled:to-green-400 disabled:cursor-not-allowed transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Creating Account...
            </div>
          ) : (
            "Create Account"
          )}
        </button>
        
        <div className="text-center pt-4 border-t border-gray-200">
          <span className="text-gray-600">Already have an account? </span>
          <Link 
            to="/login" 
            className="text-blue-600 hover:text-blue-700 font-semibold transition duration-200"
          >
            Sign In
          </Link>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
