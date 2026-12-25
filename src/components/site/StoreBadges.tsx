import appleEn from "@/assets/app-store-en.svg.asset.json";
import appleFr from "@/assets/app-store-fr.svg.asset.json";
import appleNl from "@/assets/app-store-nl.svg.asset.json";
import googleEn from "@/assets/google-play-en.png.asset.json";
import googleFr from "@/assets/google-play-fr.png.asset.json";
import googleNl from "@/assets/google-play-nl.png.asset.json";
import { useT } from "@/lib/i18n";
import { LINKS } from "@/lib/links";

const apple = { nl: appleNl.url, fr: appleFr.url, en: appleEn.url };
const google = { nl: googleNl.url, fr: googleFr.url, en: googleEn.url };

function Badge({ url, src, alt, className }: { url: string | null; src: string; alt: string; className: string }) {
  const img = <img src={src} alt={alt} loading="lazy" className={className} />;
  return url ? (
    <a href={url} target="_blank" rel="noreferrer">
      {img}
    </a>
  ) : (
    img
  );
}

/** Official store badges. Until the app links exist they are shown, not linked, with a "coming soon" line. */
export function StoreBadges() {
  const { x, lang } = useT();
  const live = LINKS.appStore || LINKS.googlePlay;
  return (
    <div>
      {/* The Google artwork carries its own margin, so it is drawn larger to match Apple's 40px badge. */}
      <div className="flex flex-wrap items-center gap-1">
        <Badge url={LINKS.appStore} src={apple[lang]} alt={`${x.applePrefix} App Store`} className="h-10 w-auto" />
        <Badge url={LINKS.googlePlay} src={google[lang]} alt={`${x.googlePrefix} Google Play`} className="h-[58px] w-auto" />
      </div>
      {live ? null : <p className="mt-1 text-sm opacity-70">{x.soon}</p>}
    </div>
  );
}
