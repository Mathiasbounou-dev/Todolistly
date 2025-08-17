import { Header } from "./components/header";
import { MenuBlogPostsWithFooter } from "./full-width-header-navigation";

export const FloatingBlogPostsWithFooter = () => (
    <Header
        isFullWidth
        isFloating
        items={[
            { label: "Products", href: "/products", menu: <MenuBlogPostsWithFooter isFloating /> },
            { label: "Services", href: "/Services", menu: <MenuBlogPostsWithFooter isFloating /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <MenuBlogPostsWithFooter isFloating /> },
            { label: "About", href: "/about" },
        ]}
    />
);
