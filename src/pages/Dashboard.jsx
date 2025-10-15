// Dashboard page
import { useStore } from "../store/useStore";
import { logOut } from "../services/auth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  ShoppingCart, 
  Menu, 
  Clock, 
  DollarSign, 
  LogOut,
  User
} from "lucide-react";

const Dashboard = () => {
  const { user, clearUser } = useStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await logOut();
    if (!error) {
      clearUser();
      toast.success("Logged out successfully");
      navigate("/login");
    } else {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">BurgerRick POS</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">{user?.displayName || user?.email}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-3 py-2 text-red-600 hover:text-red-700 transition"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h2>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Today's Sales</p>
                  <p className="text-2xl font-semibold text-gray-900">$1,234</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <ShoppingCart className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Orders Today</p>
                  <p className="text-2xl font-semibold text-gray-900">45</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Pending Orders</p>
                  <p className="text-2xl font-semibold text-gray-900">8</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <Menu className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Menu Items</p>
                  <p className="text-2xl font-semibold text-gray-900">24</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              onClick={() => navigate("/pos")}
              className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-lg shadow transition"
            >
              <ShoppingCart className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Point of Sale</h3>
              <p className="text-blue-100">Process new orders</p>
            </button>
            
            <button
              onClick={() => navigate("/menu")}
              className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-lg shadow transition"
            >
              <Menu className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Menu Management</h3>
              <p className="text-green-100">Add or edit menu items</p>
            </button>
            
            <button
              onClick={() => navigate("/pending")}
              className="bg-orange-600 hover:bg-orange-700 text-white p-6 rounded-lg shadow transition"
            >
              <Clock className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Pending Orders</h3>
              <p className="text-orange-100">View unpaid orders</p>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
