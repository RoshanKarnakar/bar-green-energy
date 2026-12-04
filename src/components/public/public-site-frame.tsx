import Image from "next/image";
import { Suspense } from "react";
import SiteNavbar from "@/components/public/site-navbar";
import SiteFooter from "@/components/public/site-footer";

export default function PublicSiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense
        fallback={
          <header aria-hidden="true" className="fixed top-0 left-0 z-40 w-full border-0 bg-transparent px-5 pt-5">
            <div className="mx-auto h-[58px] max-w-[1500px] rounded-[12px] border border-light-outline-variant bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl">
              <div className="flex h-full items-center px-8">
                <Image
                  src="/images/brand/bar-navbar-logo.png"
                  alt=""
                  width={842}
                  height={282}
                  priority
                  className="h-8 w-[86px] object-contain sm:h-12 sm:w-[172px]"
                />
              </div>
            </div>
          </header>
        }
      >
        <SiteNavbar />
      </Suspense>
      <div className="pt-[78px]">{children}</div>
      <SiteFooter />
    </>
  );
}
