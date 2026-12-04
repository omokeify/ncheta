import { FormatForm } from "@/components/phone/FormatForm";
import { BANDS, COVERS, SIZES, priceKey, type CoverId, type Prices, type SizeId } from "@/lib/shop";

/** The cheapest way to have a book of each size. */
const lowest = (prices: Prices) =>
  Object.fromEntries(
    (Object.keys(SIZES) as SizeId[]).map((size) => {
      const found = (Object.keys(COVERS) as CoverId[]).flatMap((cover) => BANDS.flatMap((_, band) => prices[priceKey(size, cover, band)] ?? []));
      return [size, found.length ? Math.min(...found) : null];
    }),
  ) as Record<SizeId, number | null>;

// Design: S2-11 Size & cover
export default function ScreenS211SizeCover({ prices }: { prices: Prices }) {
  return <FormatForm from={lowest(prices)} />;
}
