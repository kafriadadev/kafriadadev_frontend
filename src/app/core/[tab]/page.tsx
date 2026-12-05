import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoreWorkspace } from "@/components/core/CoreWorkspace";
import { CORE_PREVIEW_DATA, type CoreRole, type CoreTab } from "@/components/core/coreData";

const TABS: readonly string[] = ["home", "club", "profile", "community", "marketplace"];

export const metadata: Metadata = { title: "KAFRIADA CORE preview" };

export default async function CoreTabPage({
  params,
  searchParams,
}: {
  params: Promise<{ tab: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ tab }, query] = await Promise.all([params, searchParams]);
  if (!TABS.includes(tab)) notFound();
  const requestedRole = typeof query.role === "string" ? query.role : "athlete";
  const role = (CORE_PREVIEW_DATA.roles as readonly string[]).includes(requestedRole) ? requestedRole as CoreRole : "athlete";
  return <CoreWorkspace tab={tab as CoreTab} role={role} data={CORE_PREVIEW_DATA} />;
}
