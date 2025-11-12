import { SignedOut } from "@clerk/nextjs";
import React from "react";

const SignUpPage = () => {
  return (
    <main className="flex h-screen w-full items-center justify-center">
      <SignedOut />
    </main>
  );
};

export default SignUpPage;
