import { GuidePage } from "@/components/marketing/guide-page";
import { getGuide, guideMetadata, guideParams } from "@/lib/guides";

export const dynamicParams = false;

export const generateStaticParams = () => guideParams("pricing");

export async function generateMetadata({ params }: PageProps<"/pricing/[slug]">) {
  return guideMetadata(getGuide("pricing", (await params).slug));
}

export default async function Page({ params }: PageProps<"/pricing/[slug]">) {
  return <GuidePage guide={getGuide("pricing", (await params).slug)} />;
}
