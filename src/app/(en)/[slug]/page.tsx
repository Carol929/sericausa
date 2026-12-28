import { pageMetadata } from "@/metadata";
import { SlugPage, slugParams, type SlugParams } from "@/views/SlugPage";

export const dynamicParams = false;
export const generateStaticParams = slugParams;

export async function generateMetadata({ params }: SlugParams) {
  return pageMetadata("en", (await params).slug);
}

export default async function Page({ params }: SlugParams) {
  return <SlugPage locale="en" slug={(await params).slug} />;
}
