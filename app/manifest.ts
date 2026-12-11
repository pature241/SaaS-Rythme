import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
 return { name:"Rythme", short_name:"Rythme", description:"Organise ta journée. Coche. Progresse.", start_url:"/", display:"standalone", background_color:"#0E0E10", theme_color:"#0E0E10", lang:"fr", icons:[{src:"/icons/icon-192.svg",sizes:"192x192",type:"image/svg+xml"},{src:"/icons/icon-512.svg",sizes:"512x512",type:"image/svg+xml"}] };
}
