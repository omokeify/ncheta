import { Designer, type SheetName } from "@/components/phone/Designer";
import type { Account } from "@/components/studio/store";

// Design: S2-12 Designer, with S2-13 Edit photo, S2-14 Layout, S2-15 Cover & text and
// S2-16 Preview as its panels.
export default function ScreenS212Designer({ account, first }: { account: Account; first?: SheetName }) {
  return <Designer key={account.bookId} account={account} first={first} />;
}
