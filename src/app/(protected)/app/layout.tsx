import Header from "@/components/Header";
import RequireAuth from "@/components/RequireAuth";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <Header />
      {children}
    </RequireAuth>
  );
}
