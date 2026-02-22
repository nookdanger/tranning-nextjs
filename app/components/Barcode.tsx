const BARCODE_PATTERN = [
    3, 1, 2, 1, 1, 2, 3, 1, 1, 1, 2, 1, 3, 2, 1, 1, 1, 2, 1, 3,
    1, 2, 1, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 1, 1, 2, 1, 3, 2, 1,
    1, 1, 2, 1, 3, 1, 2, 1, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 2, 1,
];

interface BarcodeProps {
    /** กว้าง SVG (px), default 240 */
    width?: number;
    /** สูง SVG (px), default 60 */
    height?: number;
}

export default function Barcode({ width = 240, height = 60 }: BarcodeProps) {
    const bars: { x: number; w: number }[] = [];
    let x = 0;
    for (let i = 0; i < BARCODE_PATTERN.length; i++) {
        const w = BARCODE_PATTERN[i];
        if (i % 2 === 0) bars.push({ x, w });
        x += w;
    }
    const scale = width / x;

    return (
        <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-5 flex flex-col items-center">
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="mb-3">
                {bars.map((bar, i) => (
                    <rect
                        key={i}
                        x={bar.x * scale}
                        y={0}
                        width={bar.w * scale}
                        height={height}
                        fill="#0f172a"
                    />
                ))}
            </svg>
            <p className="text-[12px] text-slate-500 font-medium">
                Scan at security and boarding gate
            </p>
        </div>
    );
}
