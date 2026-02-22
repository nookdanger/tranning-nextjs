"use client";

import { useRouter } from "next/navigation";
import CheckinHeader from "../../components/CheckinHeader";
import ProgressBar from "../../components/ProgressBar";
import BottomActionBar from "../../components/BottomActionBar";
import ScrollableContent from "../../components/ScrollableContent";

export default function DangerousGoodsPage() {
    const router = useRouter();

    return (
        <>
            <CheckinHeader subtitle="Dangerous Goods" currentStep={4} />
            <ProgressBar progress={4 / 5} />

            <ScrollableContent>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-xl font-bold text-slate-900 mb-2">Dangerous Goods Declaration</h2>
                    <p className="text-slate-600 text-[14px] mb-6 leading-relaxed">
                        A mandatory safety and legal declaration as required by Thai law (CAAT/AOT).
                    </p>

                    <div className="space-y-5">
                        <p className="font-bold text-[#d93025] text-[15px] leading-relaxed">
                            For the safety of the flight, the transport of specific hazardous items is strictly forbidden.
                        </p>

                        <p className="text-slate-800 text-[15px] leading-relaxed">
                            By continuing, you confirm that you and those in your booking are NOT carrying the following Dangerous Goods in your carry-on or checked baggage, which are prohibited under all circumstances:
                        </p>

                        <ul className="list-disc pl-5 space-y-4 text-[14.5px] text-slate-700 leading-relaxed marker:text-slate-400">
                            <li>
                                <span className="text-slate-800">Explosives</span> (e.g., Fireworks, Flares, Ammunition, Toy Caps, Gunpowder).
                            </li>
                            <li>
                                <span className="text-slate-800">Flammable Items</span> (e.g., Flammable Gases, Gasoline, Lighter Fluid, Aerosol Paints, Strike-Anywhere Matches).
                            </li>
                            <li>
                                <span className="text-slate-800">Corrosives &amp; Poisons</span> (e.g., Acids, Bleach, Pesticides, Toxic or Infectious Substances).
                            </li>
                            <li>
                                <span className="text-slate-800">Lithium Battery-Powered Vehicles</span> (e.g., Hoverboards, Self-Balancing Wheels, Mini-Segways are forbidden in all baggage).
                            </li>
                            <li>
                                Other items like Tear Gas, Pepper Spray, or Radioactive Material.
                            </li>
                        </ul>
                    </div>
                </div>
            </ScrollableContent>

            <BottomActionBar
                primaryLabel="Accept &amp; Continue"
                onPrimary={() => router.push("/passengers/boarding-pass")}
                aboveButtons={
                    <p className="text-center text-[13px] font-bold text-slate-700">
                        I understand and accept the dangerous goods policy.
                    </p>
                }
            />
        </>
    );
}