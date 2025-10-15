import { useState } from "react";
import { Mail, Lock, Phone, User as UserIcon } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { signIn, signInWithPhone } from "../../services/auth";
import { useStore } from "../../store/useStore";
import toast from "react-hot-toast";

const StoreLoginForm = () => {
  const [loginType, setLoginType] = useState("store"); // 'store' or 'customer'
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { setUser } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (loginType === "store") {
      if (!email || !password) {
        setError("Please enter both email and password.");
        return;
      }
    } else {
      if (!phoneNumber || !password) {
        setError("Please enter both phone number and password.");
        return;
      }
    }
    
    setError("");
    setLoading(true);
    
    let result;
    
    if (loginType === "store") {
      result = await signIn(email, password);
    } else {
      result = await signInWithPhone(phoneNumber, password);
    }
    
    const { user, userData, error: authError } = result;
    
    if (user) {
      console.log('Login successful:', { user: user.uid, userData });
      
      // If userData is null, the user document doesn't exist in Firestore
      if (!userData) {
        toast.error("Account setup incomplete. Please create a new account.");
        setError("User profile not found. Please sign up again.");
        setLoading(false);
        return;
      }
      
      setUser(user, userData);
      
      if (loginType === "store") {
        if (userData.userType === "store") {
          toast.success(`Welcome back, ${userData.displayName || user.email}!`);
          navigate("/dashboard");
        } else {
          toast.error("Access denied. Store account required.");
          setError("This is not a store account.");
        }
      } else {
        if (userData.userType === "customer") {
          toast.success(`Welcome back, ${userData.name || user.displayName}!`);
          navigate("/customer/orders");
        } else {
          toast.error("Access denied. Customer account required.");
          setError("This is not a customer account.");
        }
      }
    } else {
      setError(authError || "Login failed. Please check your credentials.");
      toast.error(authError || "Login failed. Please try again.");
    }
    
    setLoading(false);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">BurgerRick</h1>
        <p className="text-gray-600 mt-2">Sign in to your account</p>
      </div>

      {/* Login Type Toggle */}
      <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
        <button
          type="button"
          onClick={() => setLoginType("store")}
          className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
            loginType === "store"
              ? "bg-blue-600 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Store Login
        </button>
        <button
          type="button"
          onClick={() => setLoginType("customer")}
          className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
            loginType === "customer"
              ? "bg-green-600 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Customer Login
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {loginType === "store" ? (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <input
                type="email"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
              />
              <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
            <div className="relative">
              <input
                type="tel"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter your phone number"
                autoComplete="tel"
              />
              <Phone className="absolute left-4 top-3.5 text-gray-400" size={20} />
            </div>
          </div>
        )}
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
          <div className="relative">
            <input
              type="password"
              className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 ${
                loginType === "store" ? "focus:ring-blue-500" : "focus:ring-green-500"
              } focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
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
          className={`w-full ${
            loginType === "store"
              ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              : "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          } text-white py-3 rounded-xl font-semibold disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Signing in...
            </div>
          ) : (
            "Sign In"
          )}
        </button>
        
        {loginType === "store" && (
          <div className="text-center pt-4 border-t border-gray-200">
            <span className="text-gray-600">New store staff? </span>
            <Link 
              to="/store/signup" 
              className="text-blue-600 hover:text-blue-700 font-semibold transition duration-200"
            >
              Create Account
            </Link>
          </div>
        )}
      </form>
    </div>
  );
};

export default StoreLoginForm;