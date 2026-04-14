import { Toaster } from "react-hot-toast";
import FooterComponent from "../../components/FooterComponent";
import NavbarComponent from "../../components/NavbarComponent";
import Provider from "../provider";

export default function SiteLayout({ children }) {
  return (
    <Provider>
       <Toaster position="top-center" />
      <NavbarComponent/>
      <main className="flex-1">{children}</main>
      <FooterComponent />
    </Provider>
  );
}
