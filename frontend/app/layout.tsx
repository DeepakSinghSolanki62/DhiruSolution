import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: { default: "DhiruSolution | Tax, GST & Business Solutions", template: "%s | DhiruSolution" }, description: "Tax consultancy, GST, ITR, accounting and business support in Indore, Madhya Pradesh.", metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"), openGraph:{type:"website",siteName:"DhiruSolution",title:"DhiruSolution | Tax, GST & Business Solutions",description:"Your partner for tax, business and financial solutions."}, robots:{index:true,follow:true} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
