import { SourceCapture } from "@/components/SourceCapture";
import { headerLinks } from "@/lib/server/shop/site";
import HomeDesktop from "@/screens/ScreenMain";
import HomeMobile from "@/screens/ScreenHomeMobile";

// The team can change the header's links, so the page is made again at most once a minute.
export const revalidate = 60;

// The design has separate desktop and mobile homepages; CSS shows one of them.
export default async function Page() {
  return (
    <>
      <SourceCapture />
      <div className="only-wide"><HomeDesktop header={await headerLinks()} /></div>
      <div className="only-narrow"><HomeMobile /></div>
    </>
  );
}
