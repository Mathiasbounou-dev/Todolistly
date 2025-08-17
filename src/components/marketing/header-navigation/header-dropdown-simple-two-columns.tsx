import { Header } from "./components/header";
import { DropdownMenuSimpleTwoColumns } from "./dropdown-header-navigation";

export const HeaderDropdownSimpleTwoColumns = () => (
    <Header
        items={[
            { label: "Products", href: "/products", menu: <DropdownMenuSimpleTwoColumns /> },
            { label: "Services", href: "/Services", menu: <DropdownMenuSimpleTwoColumns /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <DropdownMenuSimpleTwoColumns /> },
            { label: "About", href: "/about" },
        ]}
    />
);
