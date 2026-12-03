import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-md">
        <SignUp appearance={{
          elements: {
            formButtonPrimary: "bg-[#EA002A] hover:bg-red-700 text-sm font-bold uppercase",
            card: "shadow-xl border-gray-100 rounded-2xl",
          }
        }} />
      </div>
    </div>
  );
}
