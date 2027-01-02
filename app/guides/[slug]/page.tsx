import { GuidePage } from "@/components/marketing/guide-page";
import { getGuide, guideMetadata, guideParams } from "@/lib/guides";

export const dynamicParams = false;

export const generateStaticParams = () => guideParams("guides");

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  return guideMetadata(getGuide("guides", (await params).slug));
}

export default async function Page({ params }: PageProps<"/guides/[slug]">) {
  return <GuidePage guide={getGuide("guides", (await params).slug)} />;
}
