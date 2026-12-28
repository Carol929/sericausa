import { pageMetadata } from "@/metadata";
import { SlugPage, slugParams, type SlugParams } from "@/views/SlugPage";

export const dynamicParams = false;
export const generateStaticParams = slugParams;

export async function generateMetadata({ params }: SlugParams) {
  return pageMetadata("zh", (await params).slug);
}

export default async function Page({ params }: SlugParams) {
  return <SlugPage locale="zh" slug={(await params).slug} />;
}
