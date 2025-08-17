import { Header } from "./components/header";
import { Menu4ColSlimWithFooter } from "./full-width-header-navigation";

export const Floating4ColSlimWithFooter = () => (
    <Header
        isFullWidth
        isFloating
        items={[
            { label: "Products", href: "/products", menu: <Menu4ColSlimWithFooter isFloating /> },
            { label: "Services", href: "/Services", menu: <Menu4ColSlimWithFooter isFloating /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <Menu4ColSlimWithFooter isFloating /> },
            { label: "About", href: "/about" },
        ]}
    />
);
