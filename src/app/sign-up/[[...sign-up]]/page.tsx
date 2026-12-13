import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="grid place-items-center px-5 py-16">
      <SignUp />
    </div>
  );
}
