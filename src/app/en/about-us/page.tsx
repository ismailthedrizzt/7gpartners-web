import View from "@/app/(company)/about-us/view";
import {meta,Schema} from "@/app/search";
export const metadata=meta(1,true);
export default function Page(){
 return <><Schema i={1} en={true}/><View en={true}/></>;
}
