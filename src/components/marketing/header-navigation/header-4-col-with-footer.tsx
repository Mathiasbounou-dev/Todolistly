import { Header } from "./components/header";
import { Menu3ColWithFooter as Menu4ColWithFooter } from "./full-width-header-navigation";

export const Header4ColWithFooter = () => (
    <Header
        isFullWidth
        items={[
            { label: "Products", href: "/products", menu: <Menu4ColWithFooter /> },
            { label: "Services", href: "/Services", menu: <Menu4ColWithFooter /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <Menu4ColWithFooter /> },
            { label: "About", href: "/about" },
        ]}
    />
);
