import mark from "@/assets/vion-mark.png.asset.json";
import word from "@/assets/vion-wordmark.png.asset.json";

/** The VION logo from the brand file. onDark puts it on a white tile so the dark artwork stays visible. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${onDark ? "rounded-xl bg-white px-3.5 py-2.5" : ""}`}>
      <img src={mark.url} alt="" width={176} height={128} className="h-9 w-auto" />
      <img src={word.url} alt="VION" width={184} height={51} className="h-5 w-auto" />
    </span>
  );
}
