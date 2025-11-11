import { PropsWithChildren } from "react";
import Header from "./Header";
import Footer from "./Footer";

const EcomPageLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default EcomPageLayout;
