"use client";

import { useEffect, useState } from "react";
import {
  Content,
  Header,
  HeaderGlobalBar,
  HeaderMenuButton,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  HeaderSideNavItems,
  SideNav,
  SideNavItems,
  SkipToContent,
  Theme,
} from "@carbon/react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { HOME_NAV } from "@/lib/home-content";
import { YSS } from "@/lib/youth-sports-site";

type Props = {
  children: React.ReactNode;
  /** Remove the default content padding so full-width bands reach the edges (homepage). */
  flush?: boolean;
};

export function SiteShell({ children, flush = false }: Readonly<Props>) {
  const pathname = usePathname();
  const onProductPages = pathname.startsWith(YSS.basePath);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Escape dismisses the mobile menu, as expected of an overlay.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const items = HOME_NAV.map((item) => (
    <HeaderMenuItem
      key={item.href}
      href={item.href}
      isCurrentPage={item.href === "/#products" && onProductPages}
      onClick={closeMenu}
    >
      {item.label}
    </HeaderMenuItem>
  ));

  return (
    <>
      <Theme theme="g100">
        <Header aria-label="JASADA, LLC" className="site-shell-header">
          <SkipToContent />
          <HeaderMenuButton
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            isActive={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          />
          <HeaderName href="/" prefix="">
            <span className="site-header-lockup">
              <BrandLogo variant="header" alt="" />
              <span className="site-header-lockup__text">JASADA, LLC</span>
            </span>
          </HeaderName>
          <HeaderNavigation aria-label="Primary navigation">{items}</HeaderNavigation>
          <HeaderGlobalBar>
            <a
              className="site-header-cta"
              href={`${pathname === "/" ? "" : "/"}#contact`}
              onClick={closeMenu}
            >
              Contact us
            </a>
          </HeaderGlobalBar>
          <SideNav
            aria-label="Navigation menu"
            expanded={menuOpen}
            isChildOfHeader
            isPersistent={false}
            onOverlayClick={closeMenu}
            onSideNavBlur={closeMenu}
          >
            <SideNavItems>
              <HeaderSideNavItems>{items}</HeaderSideNavItems>
            </SideNavItems>
          </SideNav>
        </Header>
      </Theme>
      <Content
        id="main-content"
        className={flush ? "site-content site-content--flush" : "site-content"}
      >
        {children}
      </Content>
    </>
  );
}

