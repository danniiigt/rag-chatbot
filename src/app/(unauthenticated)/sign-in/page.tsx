import { SignInForm } from "@/components/forms/SignInForm";

export const metadata = {
  title: "Iniciar Sesión - Hospital Automatizado",
  description: "Inicia sesión en tu cuenta",
};

const SignInPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-center">
          Hospital Automatizado
        </h1>
      </div>
      <SignInForm />
    </div>
  );
};

export default SignInPage;
