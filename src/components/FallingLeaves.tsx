import React from "react";

// Pre-computed leaf data for deterministic, varied falling animation.
// Negative delays ensure leaves appear mid-fall on page load (no empty wait).
const LEAVES = [
  { left:  4, delay: -12, fallDur: 14, swayDur: 3.2, swayOff:  0.0, size: 44, asset: 1, sway: 38, spin: 80  },
  { left: 12, delay:  -5, fallDur: 11, swayDur: 4.0, swayOff: -1.0, size: 32, asset: 2, sway: 52, spin: 130 },
  { left: 20, delay:  -9, fallDur: 13, swayDur: 3.5, swayOff:  0.8, size: 50, asset: 3, sway: 28, spin: 100 },
  { left: 28, delay:  -2, fallDur: 15, swayDur: 4.2, swayOff: -2.0, size: 38, asset: 1, sway: 45, spin: 110 },
  { left: 36, delay:  -7, fallDur: 12, swayDur: 3.8, swayOff:  1.2, size: 42, asset: 2, sway: 60, spin: 90  },
  { left: 44, delay: -14, fallDur: 10, swayDur: 3.0, swayOff: -0.5, size: 30, asset: 3, sway: 35, spin: 140 },
  { left: 52, delay:  -3, fallDur: 16, swayDur: 4.5, swayOff:  2.0, size: 48, asset: 1, sway: 48, spin: 95  },
  { left: 60, delay:  -8, fallDur: 11, swayDur: 3.6, swayOff: -1.5, size: 36, asset: 2, sway: 42, spin: 120 },
  { left: 68, delay:  -1, fallDur: 13, swayDur: 4.1, swayOff:  0.3, size: 54, asset: 3, sway: 30, spin: 85  },
  { left: 76, delay: -11, fallDur: 12, swayDur: 3.4, swayOff: -2.2, size: 40, asset: 1, sway: 55, spin: 105 },
  { left: 84, delay:  -4, fallDur: 14, swayDur: 4.3, swayOff:  1.0, size: 34, asset: 2, sway: 44, spin: 115 },
  { left: 92, delay:  -6, fallDur: 10, swayDur: 3.7, swayOff: -1.0, size: 46, asset: 3, sway: 38, spin: 90  },
  { left:  8, delay: -13, fallDur: 15, swayDur: 4.0, swayOff:  0.6, size: 28, asset: 1, sway: 50, spin: 130 },
  { left: 24, delay: -10, fallDur: 12, swayDur: 3.3, swayOff: -0.8, size: 52, asset: 2, sway: 32, spin: 95  },
  { left: 62, delay: -15, fallDur: 11, swayDur: 3.9, swayOff:  1.5, size: 38, asset: 3, sway: 46, spin: 110 },
  { left: 88, delay:  -2, fallDur: 13, swayDur: 4.2, swayOff: -1.8, size: 44, asset: 1, sway: 40, spin: 100 },
];

export function FallingLeaves() {
  return (
    <div className="fallingLeavesContainer" aria-hidden="true">
      {LEAVES.map((leaf, i) => (
        <div
          key={i}
          className="fallingLeafOuter"
          style={{
            left: `${leaf.left}%`,
            animationDuration: `${leaf.fallDur}s`,
            animationDelay: `${leaf.delay}s`,
          }}
        >
          <div
            className="fallingLeafInner"
            style={
              {
                "--sway": `${leaf.sway}px`,
                "--spin": `${leaf.spin}deg`,
                animationDuration: `${leaf.swayDur}s`,
                animationDelay: `${leaf.swayOff}s`,
              } as React.CSSProperties
            }
          >
            <img
              alt=""
              className="fallingLeafImg"
              src={`/assets/leaf-${leaf.asset}.svg`}
              style={{ width: leaf.size, height: leaf.size }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
