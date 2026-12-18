import type {NextConfig} from "next";
const config: NextConfig={
  devIndicators:false,poweredByHeader:false,
  async redirects(){
    return Object.entries({"/hakkimizda":"/about-us","/hizmetler":"/our-services","/iletisim":"/contactus","/contact":"/contactus","/services":"/our-services","/gizlilik-politikasi":"/privacy","/en/contactus":"/en/contact","/en/our-services":"/en/services","/tr":"/","/tr/:path*":"/:path*"}).map(([source,destination])=>({source,destination,permanent:true}));
  },
  async headers(){
    return [{source:"/:path*",headers:[
      {key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      {key:"Content-Security-Policy",value:"default-src 'self'; script-src 'self' 'unsafe-inline' https://vercel.live; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
      ...(process.env.VERCEL && (process.env.VERCEL_ENV!=="production" || process.env.PUBLIC_LAUNCH!=="approved")?[{key:"X-Robots-Tag",value:"noindex, nofollow"}]:[])
    ]}];
  }
};
export default config;
