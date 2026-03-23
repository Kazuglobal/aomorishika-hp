export type LeafPlacement = {
  asset: string;
  top: string;
  left: string;
  size: number;
  rotation: number;
  opacity?: number;
};

export const leafLayout = {
  desktop: [
    { asset: "/assets/leaf-1.svg", top: "-2%", left: "-1%", size: 120, rotation: -18, opacity: 0.98 },
    { asset: "/assets/leaf-2.svg", top: "0%", left: "12%", size: 92, rotation: 14, opacity: 0.92 },
    { asset: "/assets/leaf-3.svg", top: "-1%", left: "24%", size: 136, rotation: -8, opacity: 0.96 },
    { asset: "/assets/leaf-1.svg", top: "-2%", left: "38%", size: 112, rotation: 20, opacity: 0.9 },
    { asset: "/assets/leaf-2.svg", top: "-3%", left: "52%", size: 124, rotation: -12, opacity: 0.95 },
    { asset: "/assets/leaf-3.svg", top: "-1%", left: "67%", size: 100, rotation: 10, opacity: 0.92 },
    { asset: "/assets/leaf-1.svg", top: "-2%", left: "82%", size: 128, rotation: -16, opacity: 0.98 },
    { asset: "/assets/leaf-2.svg", top: "1%", left: "95%", size: 90, rotation: 24, opacity: 0.88 },
    { asset: "/assets/leaf-3.svg", top: "9%", left: "2%", size: 76, rotation: -28, opacity: 0.84 },
    { asset: "/assets/leaf-1.svg", top: "9%", left: "92%", size: 78, rotation: 22, opacity: 0.86 },
    { asset: "/assets/leaf-2.svg", top: "72%", left: "-2%", size: 118, rotation: 8, opacity: 0.9 },
    { asset: "/assets/leaf-3.svg", top: "74%", left: "88%", size: 96, rotation: -26, opacity: 0.88 },
  ] satisfies LeafPlacement[],
  mobile: [
    { asset: "/assets/leaf-1.svg", top: "-2%", left: "-4%", size: 92, rotation: -14, opacity: 0.95 },
    { asset: "/assets/leaf-2.svg", top: "-1%", left: "24%", size: 88, rotation: 12, opacity: 0.9 },
    { asset: "/assets/leaf-3.svg", top: "-2%", left: "58%", size: 98, rotation: -10, opacity: 0.95 },
    { asset: "/assets/leaf-1.svg", top: "7%", left: "86%", size: 72, rotation: 20, opacity: 0.88 },
    { asset: "/assets/leaf-2.svg", top: "72%", left: "-3%", size: 84, rotation: 14, opacity: 0.88 },
    { asset: "/assets/leaf-3.svg", top: "83%", left: "84%", size: 104, rotation: -18, opacity: 0.9 },
  ] satisfies LeafPlacement[],
} as const;
