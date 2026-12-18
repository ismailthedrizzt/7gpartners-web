import {pages,origin} from "./routes";
import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{
 return pages.flatMap(([tr,en])=>[tr,en].map(path=>({url:origin+path,alternates:{languages:{tr:origin+tr,en:origin+en,"x-default":origin+tr}}})));
}
