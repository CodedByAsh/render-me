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

  // return (
  //   <div className="flex items-center justify-center h-screen">
  //     <Card className="py-8 px-4 bg-background border-none shadow-sm w-[500px]  ">
  //       <CardHeader className="mb-8">
  //         <CardTitle className="text-3xl ">
  //           Welcome to Render<span className="text-[#7DD2FC]">ME</span>
  //         </CardTitle>
  //         <CardDescription className="text-s font-light opacity-75">
  //           Create your own digital CV and share it anywhere
  //         </CardDescription>
  //         <CardAction>Sign In</CardAction>
  //       </CardHeader>
  //       <CardContent className="flex flex-col gap-6">
  //         <Button onClick={handleGoogleSignIn} className="bg-[#FFFCF3]">
  //           <FcGoogle />
  //           Sign in with Google
  //         </Button>
  //         <Button onClick={handleGitHubSignIn} className="bg-[#FFFCF3]">
  //           <FaGithub />
  //           Sign in with GitHub
  //         </Button>
  //       </CardContent>
  //     </Card>
  //   </div>
  // );


  return (
    <div className="grid grid-cols-2 h-screen">
      <div className="col-span-1">
        <Image src="/logo.png" alt="Logo" />
      </div>
      <div className="col-span-1"></div>
    </div>
  )
}
