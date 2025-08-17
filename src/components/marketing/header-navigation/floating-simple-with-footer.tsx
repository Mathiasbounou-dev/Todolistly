import { Header } from "./components/header";
import { DropdownMenuSimpleWithFooter } from "./dropdown-header-navigation";

export const FloatingSimpleWithFooter = () => (
    <Header
        isFloating
        items={[
            { label: "Products", href: "/products", menu: <DropdownMenuSimpleWithFooter /> },
            { label: "Services", href: "/Services", menu: <DropdownMenuSimpleWithFooter /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <DropdownMenuSimpleWithFooter /> },
            { label: "About", href: "/about" },
        ]}
    />
);
