import type {ReactNode} from "react";
import LabShell from "../components/LabShell";
import "./globals.css";
export const metadata={title:"GPX White-Box Lab (Dummy)",description:"Latihan QA memakai data sintetis, tanpa database produksi"};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="id"><body><LabShell>{children}</LabShell></body></html>;}
