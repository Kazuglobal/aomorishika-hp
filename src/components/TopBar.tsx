type TopBarProps = {
  label: string;
};

export function TopBar({ label }: TopBarProps) {
  return <header className="topBar">{label}</header>;
}
