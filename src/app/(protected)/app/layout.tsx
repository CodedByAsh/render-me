import RequireAuth from "@/components/RequireAuth";
import { FormDataProvider } from "@/context/formDataContext";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <FormDataProvider>{children}</FormDataProvider>
    </RequireAuth>
  );
}
