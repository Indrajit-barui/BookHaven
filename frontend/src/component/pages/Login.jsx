import AuthAside from "../../component/auth/AuthAside";
import LoginForm from "../auth/LoginForm";
const Login = () => {
  return (
    <main className="min-h-screen bg-[#F8F0E5] p-4">

      <div className="mx-auto flex min-h-[750px] max-w-[1400px] overflow-hidden rounded-[28px] border border-[#E8D8C6] shadow-xl">

        <AuthAside
          title={<>Welcome Back<br />to BookHaven</>}
          description="Continue your reading journey and discover new stories."
        />

        {/* Signup form will go here */}
          <LoginForm />
      </div>

    </main>
  );
};

export default Login;