"use client";

import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface BottomActionBarProps {
    /** ข้อความบนปุ่ม primary (ฝั่งขวา) */
    primaryLabel: string;
    /** callback เมื่อกดปุ่ม primary */
    onPrimary: () => void;
    /** ปิดปุ่ม primary หรือไม่ */
    primaryDisabled?: boolean;
    /** ข้อความบนปุ่ม secondary (ฝั่งซ้าย) - default: "Back" */
    secondaryLabel?: string;
    /** callback เมื่อกดปุ่ม secondary - default: router.back() */
    onSecondary?: () => void;
    /** content เพิ่มเติมที่แสดงเหนือปุ่ม (เช่น ข้อความ accept policy) */
    aboveButtons?: ReactNode;
}

export default function BottomActionBar({
    primaryLabel,
    onPrimary,
    primaryDisabled = false,
    secondaryLabel = "Back",
    onSecondary,
    aboveButtons,
}: BottomActionBarProps) {
    const router = useRouter();

    const handleSecondary = onSecondary ?? (() => router.back());

    return (
        <div
            className="bg-white border-t border-slate-200 p-4 flex flex-col gap-4"
            style={{ flexShrink: 0 }}
        >
            {aboveButtons}

            <div className="flex gap-3">
                <button
                    onClick={handleSecondary}
                    className="flex-1 py-3.5 rounded-lg font-bold text-slate-700 bg-white border border-slate-300 active:bg-slate-50 transition-colors"
                >
                    {secondaryLabel}
                </button>
                <button
                    onClick={onPrimary}
                    disabled={primaryDisabled}
                    className={`flex-1 py-3.5 rounded-lg font-bold text-white transition-colors ${primaryDisabled
                            ? "bg-[#82b8cc] cursor-not-allowed"
                            : "bg-[#008bd1] active:bg-[#007da8]"
                        }`}
                >
                    {primaryLabel}
                </button>
            </div>
        </div>
    );
}
