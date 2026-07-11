import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import { JsonLd } from "@/components/site/JsonLd";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();

  return (
    <div className="grain min-h-screen flex flex-col overflow-x-hidden">
      <JsonLd path={pathname} />
      <ScrollReveal />
      <Nav />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer />
    </div>
  );
};