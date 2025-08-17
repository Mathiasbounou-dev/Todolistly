import { Header } from "./components/header";
import { DropdownMenuFeaturedPosts } from "./dropdown-header-navigation";

export const HeaderDropdownFeaturedPosts = () => (
    <Header
        items={[
            { label: "Products", href: "/products", menu: <DropdownMenuFeaturedPosts /> },
            { label: "Services", href: "/Services", menu: <DropdownMenuFeaturedPosts /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <DropdownMenuFeaturedPosts /> },
            { label: "About", href: "/about" },
        ]}
    />
);
