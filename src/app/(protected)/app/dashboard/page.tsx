import IntroText from "@/components/IntroText";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="m-4 h-[600px] w-screen flex flex-col items-center justify-center space-x-10">
      <IntroText />
      <Link href={"/app/resumeEditor"}>
        <Button className="bg-black w-[300px] py-4 text-white hover:bg-gray-800 cursor-pointer">
          Edit Resume
        </Button>
      </Link>

      <h2 className="mt-20 font-semibold text-3xl">PAGE IS UNDER CONSTRUCTION</h2>
    </main>
  );
}
