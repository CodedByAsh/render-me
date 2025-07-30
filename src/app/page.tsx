"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function SignIn() {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/app/dashboard"); // Redirect to dashboard after sign-in
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  const handleGitHubSignIn = async () => {
    try {
      const provider = new GithubAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/app/dashboard"); // Redirect to dashboard after sign-in
    } catch (error) {
      console.error("GitHub Sign-In Error:", error);
    }
  };

  return (
    <div className="grid grid-cols-1  md:grid-cols-2 h-screen gap-4 ">
      <div className="col-span-1 flex flex-col items-center justify-center">
        {/* Mobile glass card */}
        <div className="glass text-center px-5 py-25 rounded-2xl block md:hidden">
          <div className="flex items-center justify-center mb-14 md:mb-8">
            <Image src="/logo.png" alt="Logo" width={70} height={70} />
            <div className="border-l-2 border-black pl-4 ml-4 py-4 ">
              <h1 className="text-4xl font-light">
                Render
                <span className="font-medium text-accent">Me</span>
              </h1>
            </div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            className="bg-[#fffcf300] flex items-center gap-4 p-13 md:px-18 border border-[#CDCDCD] rounded-md py-2 text-lg mb-6 cursor-pointer hover:bg-[#f0f0f0]"
          >
            <FcGoogle size={26} />
            Continue with Google
          </button>

          <button
            onClick={handleGitHubSignIn}
            className="bg-[#fffcf300] flex items-center gap-4 p-13 md:px-18 border border-[#CDCDCD] rounded-md py-2 text-lg cursor-pointer hover:bg-[#f0f0f0] "
          >
            <FaGithub size={26} />
            Continue with GitHub
          </button>
        </div>

        {/* Desktop glass card  */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center mb-14 md:mb-8">
            <Image src="/logo.png" alt="Logo" width={70} height={70} />
            <div className="border-l-2 border-black pl-4 ml-4 py-4 ">
              <h1 className="text-4xl font-light">
                Render
                <span className="font-medium text-accent">Me</span>
              </h1>
            </div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            className="bg-[#fffcf300] flex items-center gap-4 p-13 md:px-18 border border-[#CDCDCD] rounded-md py-2 text-lg mb-6 cursor-pointer hover:bg-[#f0f0f0]"
          >
            <FcGoogle size={26} />
            Continue with Google
          </button>

          <button
            onClick={handleGitHubSignIn}
            className="bg-[#fffcf300] flex items-center gap-4 p-13 md:px-18 border border-[#CDCDCD] rounded-md py-2 text-lg cursor-pointer hover:bg-[#f0f0f0] "
          >
            <FaGithub size={26} />
            Continue with GitHub
          </button>
        </div>
      </div>
      <div className="col-span-1 relative bg-accent hidden md:block">
        <div className="absolute top-0 left-0 w-full h-4/7">
          <Image
            src="/geometricbg.png"
            alt="background"
            fill
            className="object-cover mb-5"
          />
        </div>
        <Image
          src="/macbook.png"
          alt="MacBook"
          width={500}
          height={500}
          className="absolute bottom-3/7 left-1/2 transform -translate-x-1/2 z-10"
        />
        <div className="absolute bottom-0 left-0 w-full h-3/7 flex flex-col items-center py-8  text-center px-15">
          <h2 className="text-2xl font-semibold mb-4">
            Create Your Professional Resume
          </h2>
          <p className="text-lg opacity-80">
            Build stunning resumes with our easy-to-use editor and share them
            instantly
          </p>
        </div>
      </div>
    </div>
  );
}
