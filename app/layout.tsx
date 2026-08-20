import "./globals.css"; import {Header,Footer} from "@/components/ui";
export const metadata={title:"VERIFY BEFORE YOU TRUST",description:"Cybersecurity Awareness, Guidance & Response"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
