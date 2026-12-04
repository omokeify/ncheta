import { AppScreen } from "@/components/AppScreen";
import { TableCard } from "@/components/events/TableCard";
import { Header } from "@/components/shop/parts";

type Props = { code: string; name: string; date: string; city: string };

// Design: G-11 Event table card (print)
export default function ScreenG11EventCard(props: Props) {
  return (
    <AppScreen className="s-g-11" background="#FFFFFF">
      <div className="no-print">
        <Header back={`/events/host?e=${props.code}`} title="Table card" sub="Print it and put one on each table" />
      </div>
      <div className="shop-body">
        <TableCard {...props} />
      </div>
    </AppScreen>
  );
}
