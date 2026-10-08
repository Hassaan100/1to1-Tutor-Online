import { redirect } from "next/navigation";

export default async function RedirectWorksheetLevelDetailPage({
  params,
}: {
  params: Promise<{ country: string; subject: string; level: string }>;
}) {
  const { country, subject } = await params;
  redirect(`/curriculum/${country}/${subject}`);
}
