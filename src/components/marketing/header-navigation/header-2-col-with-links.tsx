import { Header } from "./components/header";
import { Menu2ColWithLinks } from "./full-width-header-navigation";

export const Header2ColWithLinks = () => (
    <Header
        isFullWidth
        items={[
            { label: "Products", href: "/products", menu: <Menu2ColWithLinks /> },
            { label: "Services", href: "/Services", menu: <Menu2ColWithLinks /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <Menu2ColWithLinks /> },
            { label: "About", href: "/about" },
        ]}
    />
);
