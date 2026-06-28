import Footer from "@/src/components/common/Footer/Footer";
import Header from "@/src/components/common/Header/Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
