"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // สำคัญ: ใช้สำหรับเปลี่ยนหน้า
import {
  Clock, ArrowRight, Luggage, MapPin,
  CheckCircle2, Plane
} from "lucide-react";

export default function CheckinPage() {
  const router = useRouter(); // เรียกใช้งาน Router

  const [lastName, setLastName] = useState("");
  const [pnr, setPnr] = useState("");
  const isFormValid = lastName.trim() !== "" && pnr.trim() !== "";

  // ฟังก์ชันเมื่อกดปุ่ม Retrieve Booking
  const handleRetrieve = () => {
    // สั่งเปลี่ยนไปหน้า /passengers พร้อมส่ง lastName
    router.push(`/passengers?lastName=${encodeURIComponent(lastName)}`);
  };

  return (
    <div className="flex flex-col flex-1">
      {/* 1. Blue Banner */}
      <section className="bg-gradient-to-b from-[#008bd1] to-[#00bae6] text-white text-center pt-8 pb-16 px-6">
        <h1 className="text-3xl font-bold mb-2">Online Check-in</h1>
        <p className="text-lg font-medium">Fly Smart. Fly Qoomlee.</p>
        <p className="text-[15px] opacity-90 mt-1">Check in online and save time at the airport</p>
      </section>

      {/* --- Container สำหรับ Cards --- */}
      <div className="px-4 -mt-8 space-y-4">

        {/* 2. Retrieve Booking Card */}
        <section className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100">
          <h2 className="text-xl font-bold mb-5 text-slate-800">Retrieve Your Booking</h2>
          <div className="space-y-4">

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full p-3.5 border border-slate-300 rounded-lg outline-none focus:border-[#008bd1] focus:ring-1 focus:ring-[#008bd1] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Booking reference (PNR)</label>
              <input
                type="text"
                value={pnr}
                onChange={(e) => setPnr(e.target.value)}
                className="w-full p-3.5 border border-slate-300 rounded-lg outline-none focus:border-[#008bd1] focus:ring-1 focus:ring-[#008bd1] transition-all"
              />
            </div>

            <button
              disabled={!isFormValid}
              onClick={handleRetrieve} // เรียกฟังก์ชันเปลี่ยนหน้าตรงนี้
              className={`w-full py-3.5 rounded-lg font-bold text-lg mt-1 transition-all duration-300 ${isFormValid
                ? "bg-[#008bd1] hover:bg-[#007da8] text-white shadow-md active:scale-[0.98]"
                : "bg-[#82b8cc] text-white opacity-90 cursor-not-allowed"
                }`}
            >
              Retrieve Booking
            </button>

            <div className="bg-[#f2f8fa] p-4 rounded-xl mt-2 border border-[#e0eff5]">
              <p className="text-[13px] text-slate-700 leading-relaxed">
                <span className="font-bold text-[#007da8]">Tip:</span> Online check-in opens 24 hours before departure and closes 2 hours before departure.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Flight Status Card */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#e8f5fa] rounded-xl flex items-center justify-center text-[#008bd1]">
              <Clock size={20} />
            </div>
            <h2 className="font-bold text-lg text-slate-800">Flight Status</h2>
          </div>
          <p className="text-[14px] text-slate-600 leading-relaxed mb-4">
            Track your flight in real-time. Get updates on departure, arrival, gate changes, and delays.
          </p>
          <button className="flex items-center gap-1 text-[#007da8] font-bold text-sm">
            Check Status <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </section>
      </div>
    </div>
  );
}