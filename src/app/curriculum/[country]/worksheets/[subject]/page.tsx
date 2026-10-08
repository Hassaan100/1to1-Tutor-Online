import { redirect } from "next/navigation";

export default async function RedirectWorksheetsSubject({
  params,
}: {
  params: Promise<{ country: string; subject: string }>;
}) {
  const { country, subject } = await params;
  redirect(`/curriculum/${country}/${subject}`);
}
