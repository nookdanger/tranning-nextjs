/**
 * Wrapper สำหรับ scrollable content area
 * ใช้ร่วมกับ passengers/layout.tsx (flex column container)
 */
export default function ScrollableContent({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
            <main className="p-4 mt-2">
                {children}
            </main>
        </div>
    );
}
