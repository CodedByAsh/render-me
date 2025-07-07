import IntroText from "@/components/IntroText";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="m-4 h-screen w-screen flex flex-col items-center justify-center space-x-10">
      <IntroText />
      <Link href={"/app/resumeEditor"}>
        <Button className="bg-black w-[300px] py-4 text-white hover:bg-gray-800">
          Edit Resume
        </Button>
      </Link>
    </main>
  );
}
