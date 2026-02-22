"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";

interface CheckinHeaderProps {
    /** ชื่อย่อยของ step เช่น "Select Passengers", "Passenger Details" */
    subtitle: string;
    /** หมายเลข step ปัจจุบัน */
    currentStep: number;
    /** จำนวน step ทั้งหมด */
    totalSteps?: number;
}

export default function CheckinHeader({ subtitle, currentStep, totalSteps = 5 }: CheckinHeaderProps) {
    const router = useRouter();

    return (
        <header className="bg-white flex justify-between items-center px-4 py-3" style={{ flexShrink: 0 }}>
            <div className="flex items-center gap-3">
                <button
                    onClick={() => router.back()}
                    className="text-slate-600 p-1 active:bg-slate-100 rounded-full transition-colors"
                >
                    <X size={24} />
                </button>
                <div className="flex flex-col">
                    <span className="font-bold text-lg leading-tight text-slate-900">Check-in</span>
                    <span className="text-xs text-slate-500">{subtitle}</span>
                </div>
            </div>
            <div className="text-sm font-medium text-slate-600">
                Step {currentStep} of {totalSteps}
            </div>
        </header>
    );
}
