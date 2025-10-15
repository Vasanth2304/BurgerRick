

import StoreLoginForm from "../components/Auth/StoreLoginForm";

const LoginPage = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md mx-auto">
        <StoreLoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
