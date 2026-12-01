import PublicSiteFrame from "@/components/public/public-site-frame";

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return <PublicSiteFrame>{children}</PublicSiteFrame>;
}