import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardHome from "@/components/dashboard/DashboardHome";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}) {
  const { locale } =
    await params;

  return (
    <>
      <DashboardHeader
        role="user"
        locale={locale}
      />

      <DashboardHome
        locale={locale}
      />
    </>
  );
}