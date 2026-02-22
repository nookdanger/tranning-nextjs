import "./globals.css";
import { Home, Plane, CheckCircle2, Briefcase, Send } from "lucide-react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-200 antialiased">
        {/* Full-screen overlay จำลองมือถือ */}
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            justifyContent: "center",
            background: "#e5e7eb",
          }}
        >
          {/* Mobile container */}
          <div
            style={{
              width: "100%",
              maxWidth: "28rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              background: "#f4f7f9",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,.25)",
              position: "relative",
            }}
          >
            {/* Header */}
            <header className="bg-white flex justify-between items-center px-4 py-3 z-50" style={{ flexShrink: 0 }}>
              <div className="flex items-center gap-2">
                <Plane className="text-blue-500 rotate-45" size={28} />
                <div className="flex flex-col">
                  <span className="font-extrabold text-xl leading-none text-slate-900">Qoomlee</span>
                  <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest leading-none mt-0.5">Airline</span>
                </div>
              </div>
              <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold border border-blue-100">
                P
              </div>
            </header>

            {/* เนื้อหาหน้าเว็บ (scrollable) */}
            <div style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" }}>
              {children}
            </div>

            {/* Bottom Navigation */}
            <nav className="bg-white border-t flex justify-between px-2 py-2 z-50" style={{ flexShrink: 0 }}>
              <NavItem icon={<Home size={24} />} label="Home" />
              <NavItem icon={<Plane size={24} />} label="Flights" />
              <NavItem icon={<CheckCircle2 size={24} />} label="Check-in" active />
              <NavItem icon={<Briefcase size={24} />} label="Manage Booking" />
              <NavItem icon={<Send size={24} />} label="Contact" />
            </nav>
          </div>
        </div>
      </body>
    </html>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex flex-col items-center gap-1 w-1/5 pt-1 ${active ? 'text-[#008bd1]' : 'text-slate-600'}`}>
      {icon}
      <span className="text-[10px] text-center font-medium leading-tight">{label}</span>
    </button>
  );
}