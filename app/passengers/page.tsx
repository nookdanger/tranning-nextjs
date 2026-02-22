"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X, Check } from "lucide-react";
import CheckinHeader from "../components/CheckinHeader";
import ProgressBar from "../components/ProgressBar";
import BottomActionBar from "../components/BottomActionBar";
import ScrollableContent from "../components/ScrollableContent";

export default function SelectPassengersPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const urlLastName = searchParams.get("lastName") || "HUUM";

    const PASSENGERS = [
        { id: "1", name: `ALEX ${urlLastName}`, type: "ADT", seat: "Seat 12A" },
        { id: "2", name: `Somsee ${urlLastName}`, type: "ADT", seat: "Seat 12B" },
    ];

    const [selectedPax, setSelectedPax] = useState<string[]>(["1"]);
    const isAllSelected = selectedPax.length === PASSENGERS.length;

    const togglePassenger = (id: string) => {
        if (selectedPax.includes(id)) {
            setSelectedPax(selectedPax.filter(pId => pId !== id));
        } else {
            setSelectedPax([...selectedPax, id]);
        }
    };

    const handleToggleAll = () => {
        if (isAllSelected) {
            setSelectedPax([]);
        } else {
            setSelectedPax(PASSENGERS.map(p => p.id));
        }
    };

    const handleContinue = () => {
        const params = new URLSearchParams();
        params.set("lastName", urlLastName);
        params.set("selected", selectedPax.join(","));
        router.push(`/passengers/details?${params.toString()}`);
    };

    return (
        <>
            <CheckinHeader subtitle="Select Passengers" currentStep={2} />
            <ProgressBar progress={2 / 5} />

            <ScrollableContent>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                    <h2 className="text-xl font-bold text-slate-900 mb-1">Select Passengers</h2>
                    <p className="text-slate-600 text-[15px] mb-6">Choose passengers for check-in</p>

                    <div className="space-y-4">
                        {PASSENGERS.map((pax) => {
                            const isSelected = selectedPax.includes(pax.id);
                            return (
                                <div
                                    key={pax.id}
                                    onClick={() => togglePassenger(pax.id)}
                                    className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all ${isSelected
                                        ? "border-[#387bb6] bg-[#fcfdfd]"
                                        : "border-gray-200 bg-white"
                                        }`}
                                >
                                    {isSelected && (
                                        <div className="absolute top-0 right-0 w-0 h-0 border-t-[36px] border-t-[#387bb6] border-l-[36px] border-l-transparent rounded-tr-xl">
                                            <Check size={14} strokeWidth={3} className="absolute -top-[32px] right-[4px] text-white" />
                                        </div>
                                    )}

                                    <h3 className={`font-bold text-lg mb-2 uppercase ${isSelected ? "text-[#1d4f7c]" : "text-slate-900"}`}>
                                        {pax.name}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <span className="bg-[#eef5fb] text-[#4d85b8] text-xs font-bold px-2 py-1 rounded">
                                            {pax.type}
                                        </span>
                                        <span className="text-slate-500 text-sm">{pax.seat}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </ScrollableContent>

            {/* Select All / Clear All */}
            <div className="flex justify-end px-5 py-3" style={{ flexShrink: 0 }}>
                <button
                    onClick={handleToggleAll}
                    className="bg-white border border-slate-200 shadow-lg rounded-xl px-5 py-2.5 flex items-center gap-2 font-bold text-slate-700 active:scale-95 transition-transform"
                >
                    {isAllSelected ? <X size={18} className="text-slate-500" /> : <Check size={18} className="text-slate-500" />}
                    {isAllSelected ? "Clear All" : "Select All"}
                </button>
            </div>

            <BottomActionBar
                primaryLabel="Continue"
                onPrimary={handleContinue}
                primaryDisabled={selectedPax.length === 0}
            />
        </>
    );
}