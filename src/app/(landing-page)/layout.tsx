import { Navbar } from "@/components/LandingPage/NavBar/Navbar";
import { Metadata } from "next/types";

export const metadata: Metadata = {
  title: {
    template: "%s",
    default: "Geo Empresa Landing Page",
  },
  description: "Plataforma de consulta de fiabilidad de tierras para cultivo.",
  robots: {
    index: true,
    follow: true,
  },
};



export default function LandingPageLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
    <Navbar></Navbar>
    {children}
    </>
  )
}
