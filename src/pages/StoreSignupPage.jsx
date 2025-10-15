import StoreSignupForm from "../components/Auth/StoreSignupForm";

const StoreSignupPage = () => {
  console.log('🎯 StoreSignupPage rendered!');
  
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md mx-auto">
        <StoreSignupForm />
      </div>
    </div>
  );
};

export default StoreSignupPage;