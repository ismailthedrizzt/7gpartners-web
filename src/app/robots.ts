import {origin} from "./routes";
export default function robots(){
 return {rules:{userAgent:"*",allow:"/",disallow:["/api/"]},sitemap:origin+"/sitemap.xml"};
}
