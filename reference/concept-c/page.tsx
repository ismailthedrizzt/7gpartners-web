import Preview from "../_preview/Preview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7G Partners | Strateji ve İş Geliştirme",
  description: "Dijital dönüşüm, satış, sigorta ve gayrimenkul danışmanlığı.",
  robots: { index: false, follow: false },
  openGraph: null,
};
export default function Page() {
  return <Preview theme="c" />;
}
