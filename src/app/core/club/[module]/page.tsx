import { notFound } from "next/navigation";
import { CoreWorkspace } from "@/components/core/CoreWorkspace";
import { CORE_PREVIEW_DATA, type CoreRole } from "@/components/core/coreData";

export default async function CoreModulePage({
  params,
  searchParams,
}: {
  params: Promise<{ module: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ module }, query] = await Promise.all([params, searchParams]);
  const requestedRole = typeof query.role === "string" ? query.role : "athlete";
  const role = (CORE_PREVIEW_DATA.roles as readonly string[]).includes(requestedRole) ? requestedRole as CoreRole : "athlete";
  if (!CORE_PREVIEW_DATA.roleModules[role].some((item) => item.key === module)) notFound();
  return <CoreWorkspace tab="club" role={role} module={module} data={CORE_PREVIEW_DATA} />;
}
