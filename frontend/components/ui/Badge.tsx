import clsx from "clsx";

interface BadgeProps {
  text: string;
  color?: "green" | "yellow" | "red" | "blue";
}

export default function Badge({
  text,
  color = "blue",
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-sm font-medium",
        {
          "bg-green-100 text-green-700":
            color === "green",

          "bg-yellow-100 text-yellow-700":
            color === "yellow",

          "bg-red-100 text-red-700":
            color === "red",

          "bg-blue-100 text-blue-700":
            color === "blue",
        }
      )}
    >
      {text}
    </span>
  );
}