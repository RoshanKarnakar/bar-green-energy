"use client";

import { usePathname } from "next/navigation";
import SiteNavbar from "@/components/public/site-navbar";

export default function PublicSiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <SiteNavbar />
      <div className={isHome ? "" : "pt-[78px]"}>{children}</div>
    </>
  );
}