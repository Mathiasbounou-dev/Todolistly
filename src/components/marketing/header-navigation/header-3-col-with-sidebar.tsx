import { Header } from "./components/header";
import { Menu3ColWithSidebar } from "./full-width-header-navigation";

export const Header3ColWithSidebar = () => (
    <Header
        isFullWidth
        items={[
            { label: "Products", href: "/products", menu: <Menu3ColWithSidebar /> },
            { label: "Services", href: "/Services", menu: <Menu3ColWithSidebar /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <Menu3ColWithSidebar /> },
            { label: "About", href: "/about" },
        ]}
    />
);
