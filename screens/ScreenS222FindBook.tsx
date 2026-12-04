import { AppScreen } from "@/components/AppScreen";
import { Scanner } from "@/components/shop/book";
import { FindForm } from "@/components/shop/forms";
import { Header } from "@/components/shop/parts";

// Design: S2-22 Find a book
export default function ScreenS222FindBook() {
  return (
    <AppScreen className="s-s2-22" background="#FFFFFF">
      <Header back="/books" title="Find a book" />
      <div className="shop-body">
        <Scanner />
        <p className="or mono">or type the book ID</p>
        <FindForm />
      </div>
    </AppScreen>
  );
}
