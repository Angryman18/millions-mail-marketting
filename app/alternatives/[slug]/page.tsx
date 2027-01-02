import { GuidePage } from "@/components/marketing/guide-page";
import { getGuide, guideMetadata, guideParams } from "@/lib/guides";

export const dynamicParams = false;

export const generateStaticParams = () => guideParams("alternatives");

export async function generateMetadata({ params }: PageProps<"/alternatives/[slug]">) {
  return guideMetadata(getGuide("alternatives", (await params).slug));
}

export default async function Page({ params }: PageProps<"/alternatives/[slug]">) {
  return <GuidePage guide={getGuide("alternatives", (await params).slug)} />;
}
