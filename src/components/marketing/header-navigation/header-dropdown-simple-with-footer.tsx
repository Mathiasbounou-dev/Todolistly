import { Header } from "./components/header";
import { DropdownMenuSimpleWithFooter } from "./dropdown-header-navigation";

export const HeaderDropdownSimpleWithFooter = () => (
    <Header
        items={[
            { label: "Products", href: "/products" },
            { label: "Services", href: "/Services" },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources" },
            { label: "About", href: "/about" },
        ]}
    />
);
