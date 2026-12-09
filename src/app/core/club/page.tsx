import { CoreWorkspace } from "@/components/core/CoreWorkspace";
import { CORE_PREVIEW_DATA, type CoreRole } from "@/components/core/coreData";

export default async function CoreClubWorkspace({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const rawRole = typeof query.role === "string" ? query.role : "athlete";
  const role = (CORE_PREVIEW_DATA.roles as readonly string[]).includes(rawRole) ? rawRole as CoreRole : "athlete";
  return <CoreWorkspace tab="club" role={role} data={CORE_PREVIEW_DATA} />;
}
