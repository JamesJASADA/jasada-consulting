"use client";

import {
  Content,
  Header,
  HeaderGlobalBar,
  HeaderGlobalAction,
  HeaderMenuItem,
  HeaderNavigation,
  HeaderName,
  SkipToContent,
  Theme,
} from "@carbon/react";
import { Calendar } from "@carbon/icons-react";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { YSS } from "@/lib/youth-sports-site";

export function SiteShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();
  const pathname = usePathname();
  const onProductPages = pathname.startsWith(YSS.basePath);

  return (
    <>
      <Theme theme="g100">
        <Header aria-label="JASADA, LLC" className="site-shell-header">
          <SkipToContent />
          <HeaderName href="/" prefix="">
            <span className="site-header-lockup">
              <BrandLogo variant="header" alt="" />
              <span className="site-header-lockup__text">JASADA, LLC</span>
            </span>
          </HeaderName>
          <HeaderNavigation aria-label="Primary navigation">
            <HeaderMenuItem href="/#welcome">Welcome</HeaderMenuItem>
            <HeaderMenuItem href="/#services">What We Do</HeaderMenuItem>
            <HeaderMenuItem href={YSS.basePath} isCurrentPage={onProductPages}>
              {YSS.name}
            </HeaderMenuItem>
            <HeaderMenuItem href="/#about">About</HeaderMenuItem>
            <HeaderMenuItem href="/#contact">Contact</HeaderMenuItem>
          </HeaderNavigation>
          <HeaderGlobalBar>
            <HeaderGlobalAction
              aria-label="Email us"
              tooltipAlignment="end"
              onClick={() => router.push("/#contact")}
            >
              <Calendar size={20} />
            </HeaderGlobalAction>
          </HeaderGlobalBar>
        </Header>
      </Theme>
      <Content id="main-content">{children}</Content>
    </>
  );
}
