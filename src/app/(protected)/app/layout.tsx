import RequireAuth from "@/components/RequireAuth";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RequireAuth>{children}</RequireAuth>;
}
