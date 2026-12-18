import {Inter} from "next/font/google";
import "../globals.css";
const inter=Inter({subsets:["latin","latin-ext"],variable:"--font-inter"});
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body className={`${inter.variable} font-sans`}>{children}</body></html>;
}
