import { Plane, CreditCard } from "lucide-react";
import FlightRoute from "./FlightRoute";
import Barcode from "./Barcode";

interface BoardingData {
    passenger: string;
    type: string;
    pnr: string;
    terminal: string;
    gate: string;
    fromCode: string;
    fromCity: string;
    fromDate: string;
    toCode: string;
    toCity: string;
    toDate: string;
    flight: string;
    seat: string;
    zone: string;
    seq: string;
    boardingTime: string;
    departureTime: string;
    departureDate: string;
    arrivalTime: string;
    arrivalDate: string;
}

interface BoardingPassCardProps {
    data: BoardingData;
}

export default function BoardingPassCard({ data }: BoardingPassCardProps) {
    return (
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100">
            {/* Airline Branding Header */}
            <div className="bg-gradient-to-r from-[#0089d0] to-[#00a8e8] px-5 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Plane className="text-white rotate-[-30deg]" size={22} />
                    <span className="text-white font-extrabold text-lg tracking-wide">Qoomlee</span>
                </div>
                <span className="text-white font-bold text-sm tracking-wider">Boarding Pass</span>
            </div>

            {/* Passenger Info */}
            <div className="bg-white px-5 pt-5 pb-4">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-[11px] uppercase text-slate-400 font-semibold tracking-wider mb-1">Passenger</p>
                        <h2 className="text-xl font-extrabold text-slate-900 tracking-wide">{data.passenger}</h2>
                        <p className="text-slate-500 text-[13px] mt-0.5">
                            {data.type} • PNR: {data.pnr}
                        </p>
                    </div>
                    <div className="flex gap-6 text-center">
                        <div className="min-w-[50px]">
                            <p className="text-[11px] text-slate-400 font-semibold uppercase">Terminal</p>
                            <p className="text-2xl font-extrabold text-slate-900">{data.terminal}</p>
                        </div>
                        <div className="min-w-[40px]">
                            <p className="text-[11px] text-slate-400 font-semibold uppercase">Gate</p>
                            <p className="text-2xl font-extrabold text-slate-900">{data.gate}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Flight Route */}
            <div className="bg-white px-5 py-4">
                <FlightRoute
                    fromCode={data.fromCode}
                    fromCity={data.fromCity}
                    fromDate={data.fromDate}
                    toCode={data.toCode}
                    toCity={data.toCity}
                    toDate={data.toDate}
                    flightNumber={data.flight}
                />
            </div>

            {/* Seat / Zone / Seq / Boarding */}
            <div className="bg-white px-5 pb-4">
                <div className="flex justify-between text-center">
                    {[
                        { label: "Seat", value: data.seat },
                        { label: "Zone", value: data.zone },
                        { label: "Seq", value: data.seq },
                        { label: "Boarding", value: data.boardingTime, highlight: true },
                    ].map((item, i) => (
                        <div key={item.label} className={`flex-1 ${i > 0 ? "border-l border-slate-100" : ""}`}>
                            <p className="text-[11px] text-slate-400 font-semibold uppercase">{item.label}</p>
                            <p className={`text-2xl font-extrabold mt-0.5 ${item.highlight ? "text-[#0089d0]" : "text-slate-900"}`}>
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Departure / Arrival */}
            <div className="bg-white px-5 pb-4">
                <div className="flex gap-3">
                    {[
                        { label: "Departure", time: data.departureTime, date: data.departureDate, highlight: false },
                        { label: "Arrival", time: data.arrivalTime, date: data.arrivalDate, highlight: true },
                    ].map((item) => (
                        <div key={item.label} className="flex-1 bg-[#f0f7ff] rounded-xl p-3.5">
                            <p className="text-[11px] text-slate-400 font-semibold uppercase mb-1">{item.label}</p>
                            <p className={`text-2xl font-extrabold ${item.highlight ? "text-[#0089d0]" : "text-slate-900"}`}>
                                {item.time}
                                <span className="text-sm font-medium text-slate-500 ml-1">UTC</span>
                            </p>
                            <p className="text-[12px] text-slate-500 mt-0.5">{item.date}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Barcode */}
            <div className="bg-white px-5 pb-4">
                <Barcode />
            </div>

            {/* Add to Apple Wallet */}
            <div className="bg-white px-5 pb-5">
                <button className="w-full flex items-center justify-center gap-3 bg-[#0a1929] text-white py-3.5 rounded-xl font-bold text-[15px] active:bg-[#1a2a3a] transition-colors">
                    <CreditCard size={20} />
                    Add to Apple Wallet
                </button>
            </div>
        </div>
    );
}
