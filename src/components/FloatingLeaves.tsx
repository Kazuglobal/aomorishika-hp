import { leafLayout } from "./leafLayout";

function LeafLayer({
  className,
  leaves,
}: {
  className: string;
  leaves: typeof leafLayout.desktop;
}) {
  return (
    <div className={className}>
      {leaves.map((leaf, index) => (
        <span
          aria-hidden="true"
          className="floatingLeaf"
          key={`${leaf.asset}-${index}`}
          style={{
            top: leaf.top,
            left: leaf.left,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            opacity: leaf.opacity ?? 1,
            transform: `rotate(${leaf.rotation}deg)`,
          }}
        >
          <img alt="" className="floatingLeafImage" src={leaf.asset} />
        </span>
      ))}
    </div>
  );
}

export function FloatingLeaves() {
  return (
    <div aria-hidden="true" className="floatingLeaves">
      <LeafLayer className="floatingLeavesLayer floatingLeavesLayerDesktop" leaves={leafLayout.desktop} />
      <LeafLayer className="floatingLeavesLayer floatingLeavesLayerMobile" leaves={leafLayout.mobile} />
    </div>
  );
}
