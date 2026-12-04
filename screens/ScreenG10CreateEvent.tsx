import { AppScreen } from "@/components/AppScreen";
import { NewEventForm } from "@/components/events/forms";
import { Header } from "@/components/shop/parts";

// Design: G-10 Create event
export default function ScreenG10CreateEvent() {
  return (
    <AppScreen className="s-g-10" background="#FFFFFF">
      <Header back="/events" title="New event album" sub="Guests add photos with a QR code" />
      <NewEventForm />
    </AppScreen>
  );
}
