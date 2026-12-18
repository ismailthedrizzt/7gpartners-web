import Preview from "../_preview/Preview";
import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
const face = Source_Serif_4({ subsets: ["latin", "latin-ext"], style: ["normal","italic"] });
export const metadata: Metadata = {
  title: "7G Partners | Yönetim Danışmanlığı",
  description: "Dijital dönüşüm, satış, sigorta ve gayrimenkul danışmanlığı.",
  robots: { index: false, follow: false },
  openGraph: null,
};
export default function Page() {
  return <Preview theme="a" serif={face.style.fontFamily} />;
}
