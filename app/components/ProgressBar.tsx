interface ProgressBarProps {
    /** สัดส่วน progress (0 ถึง 1) เช่น 0.4 = 40% */
    progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
    const clampedProgress = Math.max(0, Math.min(1, progress));

    return (
        <div className="flex w-full bg-gray-100" style={{ height: '4px', flexShrink: 0 }}>
            <div
                className="bg-gradient-to-r from-[#4ea5d9] to-[#387bb6] transition-all duration-300"
                style={{ width: `${clampedProgress * 100}%` }}
            />
        </div>
    );
}
