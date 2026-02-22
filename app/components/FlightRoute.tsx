import { Plane } from "lucide-react";

interface FlightRouteProps {
    fromCode: string;
    fromCity: string;
    fromDate: string;
    toCode: string;
    toCity: string;
    toDate: string;
    flightNumber: string;
}

export default function FlightRoute({
    fromCode,
    fromCity,
    fromDate,
    toCode,
    toCity,
    toDate,
    flightNumber,
}: FlightRouteProps) {
    return (
        <div className="border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
                {/* From */}
                <div className="text-center flex-1">
                    <p className="text-[11px] text-slate-400 font-medium truncate px-1">{fromCity}</p>
                    <p className="text-3xl font-extrabold text-[#0089d0] mt-1">{fromCode}</p>
                    <p className="text-[11px] text-slate-500 mt-1">{fromDate}</p>
                </div>

                {/* Flight Icon & Number */}
                <div className="flex flex-col items-center px-3">
                    <div className="flex items-center gap-1">
                        <div className="h-[1px] w-5" style={{ borderTop: "1px dashed #cbd5e1" }} />
                        <Plane size={16} className="text-slate-400" />
                        <div className="h-[1px] w-5" style={{ borderTop: "1px dashed #cbd5e1" }} />
                    </div>
                    <span className="bg-[#0089d0] text-white text-[11px] font-bold px-3 py-1 rounded-full mt-1.5">
                        {flightNumber}
                    </span>
                </div>

                {/* To */}
                <div className="text-center flex-1">
                    <p className="text-[11px] text-slate-400 font-medium truncate px-1">{toCity}</p>
                    <p className="text-3xl font-extrabold text-[#0089d0] mt-1">{toCode}</p>
                    <p className="text-[11px] text-slate-500 mt-1">{toDate}</p>
                </div>
            </div>
        </div>
    );
}
