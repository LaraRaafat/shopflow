import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } =
    await params;

  return (
    <div
      style={{
        display: "flex",

        minHeight: "100vh",

        background:
          "var(--amoon-black)",
      }}
    >
      <DashboardSidebar
        role="user"
        locale={locale}
      />

      <div
        style={{
          flex: 1,

          display: "flex",

          flexDirection:
            "column",
        }}
      >
        <main
          style={{
            flex: 1,

            padding: "32px",

            overflow: "auto",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}