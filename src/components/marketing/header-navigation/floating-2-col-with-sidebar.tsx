import { Header } from "./components/header";
import { MenuFloating2ColWithSidebar } from "./full-width-header-navigation";

export const Floating2ColWithSidebar = () => (
    <Header
        isFullWidth
        isFloating
        items={[
            { label: "Products", href: "/products", menu: <MenuFloating2ColWithSidebar isFloating /> },
            { label: "Services", href: "/Services", menu: <MenuFloating2ColWithSidebar isFloating /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <MenuFloating2ColWithSidebar isFloating /> },
            { label: "About", href: "/about" },
        ]}
    />
);
