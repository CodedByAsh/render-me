import Header from "@/components/Header";
import RequireAuth from "@/components/RequireAuth";
import { FormDataProvider } from "@/context/formDataContext";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <Header />
      <FormDataProvider>{children}</FormDataProvider>
    </RequireAuth>
  );
}
