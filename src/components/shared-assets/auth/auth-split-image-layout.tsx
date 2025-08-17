import { ReactNode } from "react";
import { cx } from "@/utils/cx";

interface AuthSplitImageLayoutProps {
  children: ReactNode;
  imageUrl?: string;
  imageAlt?: string;
  className?: string;
}

/**
 * A split-image layout for authentication pages.
 * This component provides a layout with an image on one side and content on the other.
 */
export const AuthSplitImageLayout = ({
  children,
  imageUrl = "https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1632&h=2000&q=80",
  imageAlt = "Authentication background image",
  className,
}: AuthSplitImageLayoutProps) => {
  return (
    <div className={cx("flex min-h-screen flex-col md:flex-row", className)}>
      {/* Content side */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 md:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          {children}
        </div>
      </div>
      
      {/* Image side */}
      <div className="relative hidden flex-1 md:block">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-primary/10"></div>
      </div>
    </div>
  );
};