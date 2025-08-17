import { Header } from "./components/header";
import { MenuBlogPostsWithFooter } from "./full-width-header-navigation";

export const HeaderBlogPostsWithFooter = () => (
    <Header
        isFullWidth
        items={[
            { label: "Products", href: "/products", menu: <MenuBlogPostsWithFooter /> },
            { label: "Services", href: "/Services", menu: <MenuBlogPostsWithFooter /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <MenuBlogPostsWithFooter /> },
            { label: "About", href: "/about" },
        ]}
    />
);
