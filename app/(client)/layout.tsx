import React from "react";
import Footer from "@/src/components/common/Footer/Footer";
import { Header } from "@/src/components/common/Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <React.Fragment>
      <Header />
      <main>{children}</main>
      <Footer />
    </React.Fragment>
  );
}
