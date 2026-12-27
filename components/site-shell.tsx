import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Spotlight } from "@/components/spotlight";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Spotlight />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
