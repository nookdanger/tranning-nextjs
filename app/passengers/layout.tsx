/**
 * Layout สำหรับทุกหน้าใน check-in flow (/passengers/*)
 * ใช้ fixed inset-0 overlay เพื่อซ่อน root header/nav
 * แล้วแสดง full-height flex column container ของตัวเอง
 */
export default function PassengersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 100,
                display: "flex",
                justifyContent: "center",
                background: "#e5e7eb",
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: "28rem",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    background: "#f8fafc",
                    boxShadow: "0 25px 50px -12px rgba(0,0,0,.25)",
                }}
            >
                {children}
            </div>
        </div>
    );
}
