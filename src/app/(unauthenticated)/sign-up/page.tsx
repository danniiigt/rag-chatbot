import { SignUpForm } from "@/components/forms/SignUpForm";

export const metadata = {
  title: "Crear Cuenta - Hospital Automatizado",
  description: "Crea tu cuenta nueva",
};

const SignUpPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-center">
          Hospital Automatizado
        </h1>
      </div>
      <SignUpForm />
    </div>
  );
};

export default SignUpPage;
