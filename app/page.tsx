import { SourceCapture } from "@/components/SourceCapture";
import HomeDesktop from "@/screens/ScreenMain";
import HomeMobile from "@/screens/ScreenHomeMobile";

// The design has separate desktop and mobile homepages; CSS shows one of them.
export default function Page() {
  return (
    <>
      <SourceCapture />
      <div className="only-wide"><HomeDesktop /></div>
      <div className="only-narrow"><HomeMobile /></div>
    </>
  );
}
