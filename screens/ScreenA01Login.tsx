import { Logo } from "@/components/Logo";
import { StaffLoginForm } from "@/components/admin/forms";

// Design: A-01 Staff log in
export default function ScreenA01Login() {
  return (
    <div className="s-a-01 admin" style={{ background: "#F2F4EF", display: "flex", position: "relative" }} data-live>
      <div style={{ width: "100%", minHeight: "900px", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 480px", background: "#243838", padding: "56px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", color: "#FFFFFF" }}>
          <Logo tone="lime" style={{ width: "112px", height: "30px" }} />
          <div className="arch" style={{ width: "220px", height: "300px", background: "#B2FA63", position: "relative" }}>
            <span style={{ position: "absolute", left: "82px", top: "90px", width: "56px", height: "56px", borderRadius: "50%", background: "#FF7833" }} />
          </div>
          <p className="mono" style={{ margin: 0, color: "#C3CCC6" }}>Team console · staff only</p>
        </div>
        <div style={{ flex: "1 1 480px", padding: "56px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF" }}>
          <StaffLoginForm />
        </div>
      </div>
    </div>
  );
}
