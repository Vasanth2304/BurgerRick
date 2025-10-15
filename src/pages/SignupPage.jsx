
import SignupForm from "../components/Auth/SignupForm";

const SignupPage = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50 p-4">
      <div className="w-full max-w-md mx-auto">
        <SignupForm />
      </div>
    </div>
  );
};

export default SignupPage;
