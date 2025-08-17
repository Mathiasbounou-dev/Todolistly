import { Header } from "./components/header";
import { MenuBlogPostsWithSidebar } from "./full-width-header-navigation";

export const HeaderBlogPostsWithSidebar = () => (
    <Header
        isFullWidth
        items={[
            { label: "Products", href: "/products", menu: <MenuBlogPostsWithSidebar /> },
            { label: "Services", href: "/Services", menu: <MenuBlogPostsWithSidebar /> },
            { label: "Pricing", href: "/pricing" },
            { label: "Resources", href: "/resources", menu: <MenuBlogPostsWithSidebar /> },
            { label: "About", href: "/about" },
        ]}
    />
);
