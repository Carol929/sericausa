import { pageMetadata } from "@/metadata";
import { Home } from "@/views/Home";

export const metadata = pageMetadata("zh");

export default function Page() {
  return <Home locale="zh" />;
}
