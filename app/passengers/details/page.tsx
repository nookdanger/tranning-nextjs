"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import CheckinHeader from "../../components/CheckinHeader";
import ProgressBar from "../../components/ProgressBar";
import BottomActionBar from "../../components/BottomActionBar";
import ScrollableContent from "../../components/ScrollableContent";

export default function PassengerDetailsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const urlLastName = searchParams.get("lastName") || "HUUM";
    const selectedIds = (searchParams.get("selected") || "1,2").split(",");

    const ALL_PASSENGERS = [
        { id: "1", name: `ALEX ${urlLastName}`, nationality: "US", phoneCode: "+1", phone: "5551234567", country: "United States", flag: "🇺🇸" },
        { id: "2", name: `Somsee ${urlLastName}`, nationality: "US", phoneCode: "+1", phone: "5551234567", country: "United States", flag: "🇺🇸" },
    ];

    const selectedPassengers = ALL_PASSENGERS.filter(p => selectedIds.includes(p.id));
    const [formData] = useState(selectedPassengers);

    return (
        <>
            <CheckinHeader subtitle="Passenger Details" currentStep={3} />
            <ProgressBar progress={3 / 5} />

            <ScrollableContent>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                    <h2 className="text-xl font-bold text-slate-900 mb-1">Passenger Details</h2>
                    <p className="text-slate-600 text-[15px] mb-6">Enter required information for each passenger</p>

                    <div className="space-y-5">
                        {formData.map((pax, index) => (
                            <div key={pax.id} className="p-5 rounded-xl border border-gray-200 bg-white space-y-4">
                                <h3 className="font-bold text-[17px] text-slate-900 uppercase">
                                    {index + 1}. {pax.name}
                                </h3>

                                {/* Input: Nationality */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-bold text-slate-700">Nationality</label>
                                    <input
                                        type="text"
                                        defaultValue={pax.nationality}
                                        className="w-full p-3.5 border border-slate-300 rounded-lg outline-none focus:border-[#387bb6] focus:ring-1 focus:ring-[#387bb6] transition-all text-slate-900 font-medium"
                                    />
                                </div>

                                {/* Input: Phone Number */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                                    <div className="flex gap-3">
                                        <div className="w-[120px] flex flex-col gap-1.5">
                                            <div className="flex items-center justify-between border border-slate-300 rounded-lg p-3.5 bg-white cursor-pointer hover:border-slate-400 transition-colors">
                                                <div className="flex items-center gap-2 font-medium text-slate-900">
                                                    <span>{pax.flag}</span>
                                                    <span>{pax.phoneCode}</span>
                                                </div>
                                                <ChevronDown size={16} className="text-slate-400" />
                                            </div>
                                            <span className="text-[11px] text-slate-500 pl-1">{pax.country}</span>
                                        </div>

                                        <div className="flex-1">
                                            <input
                                                type="tel"
                                                defaultValue={pax.phone}
                                                className="w-full p-3.5 border border-slate-300 rounded-lg outline-none focus:border-[#387bb6] focus:ring-1 focus:ring-[#387bb6] transition-all text-slate-900 font-medium h-[52px]"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollableContent>

            <BottomActionBar
                primaryLabel="Continue"
                onPrimary={() => router.push("/passengers/dangerous-goods")}
            />
        </>
    );
}