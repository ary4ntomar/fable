import { SignupForm } from "@/components/Signup/signup";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-background">
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  );
}
