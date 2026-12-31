type Props = { text: string; look: "error" | "ok" };

export function FormMessage({ text, look }: Props) {
  return (
    <p
      role={look === "error" ? "alert" : "status"}
      className={`rounded-md border-2 bg-surface p-3 font-medium ${
        look === "error" ? "border-stop text-stop" : "border-ok text-ok"
      }`}
    >
      {text}
    </p>
  );
}
