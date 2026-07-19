export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function titleFromPath(pathname: string) {
  const segment = pathname.split("/").filter(Boolean).pop() ?? "home";
  return segment.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}
