import { cn } from "../lib/utils";

export function SettingsNavLink({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button className={cn("settings-link", active && "is-active")} onClick={onClick} type="button">
      {label}
    </button>
  );
}
