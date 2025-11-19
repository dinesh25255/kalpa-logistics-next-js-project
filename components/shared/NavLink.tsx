"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  to: string;
  className?: string;
  activeClassName?: string;
  pendingClassName?: string; // (optional, kept for API parity)
  children: React.ReactNode;
  exact?: boolean; // optional for strict matching
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  (
    {
      to,
      className,
      activeClassName,
      pendingClassName, // currently unused, but reserved for transitions
      children,
      exact = false,
      ...props
    },
    ref
  ) => {
    const pathname = usePathname();

    const isActive = exact
      ? pathname === to
      : pathname.startsWith(to) && to !== "/";

    return (
      <Link
        ref={ref}
        href={to}
        className={cn(className, isActive && activeClassName)}
        {...props}
      >
        {children}
      </Link>
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };
