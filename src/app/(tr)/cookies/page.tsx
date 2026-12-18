import View from "@/app/Legal";
import {meta,Schema} from "@/app/search";
export const metadata=meta(10,false);
export default function Page(){
 return <><Schema i={10} en={false}/><View en={false} i={10}/></>;
}
