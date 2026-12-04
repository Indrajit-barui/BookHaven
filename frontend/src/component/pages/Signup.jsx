import AuthAside from "../../component/auth/AuthAside";
import SignupForm from "../../component/auth/SignupForm";
const Signup = () => {
  return (
    <main className="min-h-screen bg-[#F8F0E5] p-4">

      <div className="mx-auto flex min-h-[750px] max-w-[1400px] overflow-hidden rounded-[28px] border border-[#E8D8C6] shadow-xl">

        <AuthAside
          title={<>Join<br />BookHaven</>}
          description="Create your account and step into a world of incredible books."
        />

        {/* Signup form will go here */}
          <SignupForm />
      </div>

    </main>
  );
};

export default Signup;