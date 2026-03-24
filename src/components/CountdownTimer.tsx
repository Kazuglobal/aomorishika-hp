import { useState, useEffect } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
};

function getTimeLeft(deadlineIso: string): TimeLeft {
  const diff = new Date(deadlineIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
    expired: false,
  };
}

type CountdownTimerProps = {
  deadlineIso: string;
  deadlineLabel: string;
};

export function CountdownTimer({ deadlineIso, deadlineLabel }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(deadlineIso));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(deadlineIso)), 1_000);
    return () => clearInterval(id);
  }, [deadlineIso]);

  if (timeLeft.expired) {
    return (
      <div className="countdownWrap">
        <p className="countdownExpired">受付期間は終了しました</p>
      </div>
    );
  }

  const isUrgent = timeLeft.days <= 7;

  const blocks: { value: number; unit: string }[] = [
    { value: timeLeft.days, unit: "日" },
    { value: timeLeft.hours, unit: "時間" },
    { value: timeLeft.minutes, unit: "分" },
    { value: timeLeft.seconds, unit: "秒" },
  ];

  return (
    <div className={`countdownWrap${isUrgent ? " countdownWrap--urgent" : ""}`}>
      <p className="countdownLabel">
        <span className="countdownLabelDeadline">{deadlineLabel}</span>
        <span className="countdownLabelSuffix">まで</span>
      </p>
      <div className="countdownBlocks" aria-live="polite" aria-atomic="true">
        {blocks.map(({ value, unit }, i) => (
          <div key={unit} className="countdownBlockWrap">
            <div className="countdownBlock">
              <span className="countdownNum">{String(value).padStart(2, "0")}</span>
            </div>
            <span className="countdownUnit">{unit}</span>
            {i < blocks.length - 1 && (
              <span className="countdownSep" aria-hidden="true">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
