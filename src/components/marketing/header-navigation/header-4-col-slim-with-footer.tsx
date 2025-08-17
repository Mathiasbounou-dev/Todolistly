import { Header } from "./components/header";
import { Menu4ColSlimWithFooter } from "./full-width-header-navigation";

export const Header4ColSlimWithFooter = () => (
    <Header
        isFullWidth
        items={[
            { label: "Products", href: "/products", menu: <Menu4ColSlimWithFooter /> },
            { label: "Services", href: "/Services", menu: <Menu4ColSlimWithFooter /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <Menu4ColSlimWithFooter /> },
            { label: "About", href: "/about" },
        ]}
    />
);
