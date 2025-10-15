
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { onAuthStateChange } from "./services/auth";
import { useStore } from "./store/useStore";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import StoreSignupPage from "./pages/StoreSignupPage";
import Dashboard from "./pages/Dashboard";
import POSPage from "./pages/POSPage";
import MenuPage from "./pages/MenuPage";
import PendingPage from "./pages/PendingPage";
import CustomerOrdersPage from "./pages/CustomerOrdersPage";
import TestPage from "./pages/TestPage";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  const { setUser, clearUser, setLoading } = useStore();

  useEffect(() => {
    console.log('App mounted - Setting up auth listener');
    setLoading(true);
    
    try {
      const unsubscribe = onAuthStateChange((user, userData) => {
        console.log('Auth state changed:', { user: !!user, userData });
        if (user) {
          setUser(user, userData);
        } else {
          clearUser();
        }
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error('Error setting up auth listener:', error);
      setLoading(false);
    }
  }, [setUser, clearUser, setLoading]);

  return (
    <Router>
      <div className="App w-full min-h-screen">
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/store/signup" element={<StoreSignupPage />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/pos" 
            element={
              <ProtectedRoute>
                <POSPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/menu" 
            element={
              <ProtectedRoute>
                <MenuPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/pending" 
            element={
              <ProtectedRoute>
                <PendingPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/customer/orders" 
            element={
              <ProtectedRoute>
                <CustomerOrdersPage />
              </ProtectedRoute>
            } 
          />
          {/* Test page to verify Firebase setup */}
          <Route path="/test" element={<TestPage />} />
          {/* Default route: redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
