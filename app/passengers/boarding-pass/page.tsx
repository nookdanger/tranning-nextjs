"use client";

import { useRouter } from "next/navigation";
import CheckinHeader from "../../components/CheckinHeader";
import ProgressBar from "../../components/ProgressBar";
import ScrollableContent from "../../components/ScrollableContent";
import BoardingPassCard from "../../components/BoardingPassCard";

export default function BoardingPassPage() {
    const router = useRouter();

    const boardingData = {
        passenger: "ALEX HUUM",
        type: "ADT",
        pnr: "ABC123",
        terminal: "1",
        gate: "40",
        fromCode: "BKK",
        fromCity: "Suvarnabhumi Airport,...",
        fromDate: "19 Feb 2026",
        toCode: "SIN",
        toCity: "Changi International...",
        toDate: "20 Feb 2026",
        flight: "QL123",
        seat: "12A",
        zone: "1",
        seq: "023",
        boardingTime: "21:14",
        departureTime: "14:54",
        departureDate: "Thu • 19 Feb 2026",
        arrivalTime: "17:54",
        arrivalDate: "Fri • 20 Feb 2026",
    };

    return (
        <>
            <CheckinHeader subtitle="Boarding Pass" currentStep={5} />
            <ProgressBar progress={1} />

            <ScrollableContent>
                <BoardingPassCard data={boardingData} />
            </ScrollableContent>

            {/* Footer: Done */}
            <div className="p-4" style={{ flexShrink: 0 }}>
                <button
                    onClick={() => router.push("/")}
                    className="w-full py-4 rounded-xl font-bold text-white bg-[#0a1929] active:bg-[#1a2939] transition-colors text-lg"
                >
                    Done
                </button>
            </div>
        </>
    );
}
