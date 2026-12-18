import View from "@/app/Legal";
import {meta,Schema} from "@/app/search";
export const metadata=meta(10,true);
export default function Page(){
 return <><Schema i={10} en={true}/><View en={true} i={10}/></>;
}
