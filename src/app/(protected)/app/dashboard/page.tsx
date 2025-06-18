import ResumeForm from "@/components/ResumeForm";
import UserData from "@/components/UserData";

export default function Dashboard() {
  return (
    <main className="m-4 h-screen w-screen flex items-center justify-center space-x-10">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-4">Your Info</h1>
        <UserData />
      </div>
      <ResumeForm />
    </main>
  );
}
