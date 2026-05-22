import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--amoon-black)" }}>
      <DashboardSidebar role="admin" locale={locale} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <DashboardHeader role="admin" />
        <main style={{ flex: 1, padding: "32px", overflow: "auto" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
