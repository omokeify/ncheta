import { COVERS, SIZES, STATUS } from "@/lib/shop";
import { handle } from "@/lib/server/http";
import { csv } from "@/lib/server/shop/csv";
import { findOrders } from "@/lib/server/shop/reports";
import { requireStaffFor } from "@/lib/server/shop/staff";

export function GET(request: Request) {
  return handle(async () => {
    await requireStaffFor("orders.view");
    const query = new URL(request.url).searchParams;
    const orders = await findOrders(query.get("status") ?? "", query.get("q") ?? "", query.get("from") ?? "", query.get("to") ?? "");
    return csv(
      "ncheta-orders",
      ["Order", "Placed", "Status", "Customer", "Email", "Phone", "Address", "State", "Zone", "Book", "Book ID", "Size", "Cover", "Pages", "Copies", "Total (NGN)", "Refund due", "Discount code", "Discount (NGN)", "Courier", "Tracking"],
      orders.map((o) => [o.id, o.createdAt, STATUS[o.status].label, o.address.name, o.email, o.address.phone, `${o.address.line}, ${o.address.city}`, o.address.state, o.zone, o.title, o.bookCode, SIZES[o.size], COVERS[o.cover], o.pages, o.copies, o.total, o.refundDue ? "Yes" : "", o.discountCode ?? "", o.discount ?? "", o.courier ?? "", o.tracking ?? ""]),
    );
  });
}
