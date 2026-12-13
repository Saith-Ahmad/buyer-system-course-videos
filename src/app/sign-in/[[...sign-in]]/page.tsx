import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="grid place-items-center px-5 py-16">
      <SignIn />
    </div>
  );
}
