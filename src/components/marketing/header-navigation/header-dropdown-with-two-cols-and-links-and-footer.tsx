import { Header } from "./components/header";
import { DropdownMenuWithTwoColsAndLinksAndFooter } from "./dropdown-header-navigation";

export const HeaderDropdownWithTwoColsAndLinksAndFooter = () => (
    <Header
        items={[
            { label: "Products", href: "/products", menu: <DropdownMenuWithTwoColsAndLinksAndFooter /> },
            { label: "Services", href: "/Services", menu: <DropdownMenuWithTwoColsAndLinksAndFooter /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <DropdownMenuWithTwoColsAndLinksAndFooter /> },
            { label: "About", href: "/about" },
        ]}
    />
);
