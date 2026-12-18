import View from "@/app/(company)/our-services/view";
import {meta,Schema} from "@/app/search";
export const metadata=meta(2,true);
export default function Page(){
 return <><Schema i={2} en={true}/><View en={true}/></>;
}
