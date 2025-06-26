import ContentBlock from "@/components/ContentBlock";
import EditFormPopup from "@/components/EditFormPopup";
import IntroText from "@/components/IntroText";

import UserData from "@/components/UserData";

export default function Dashboard() {
  return (
    <main className="m-4 h-screen w-screen flex flex-col items-center justify-center space-x-10">
      <IntroText />
      <ContentBlock type="Personal Info">
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold mb-4">Your Info</h1>
          <UserData />
        </div>
      </ContentBlock>
    </main>
  );
}
