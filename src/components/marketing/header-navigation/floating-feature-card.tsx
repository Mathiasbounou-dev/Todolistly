import { Header } from "./components/header";
import { DropdownMenuFeatureCard } from "./dropdown-header-navigation";

export const FloatingFeatureCard = () => (
    <Header
        isFloating
        items={[
            { label: "Products", href: "/products", menu: <DropdownMenuFeatureCard /> },
            { label: "Services", href: "/Services", menu: <DropdownMenuFeatureCard /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <DropdownMenuFeatureCard /> },
            { label: "About", href: "/about" },
        ]}
    />
);
