import { ViewTransition } from "react";
import Image from "next/image";
import { site } from "@/content/site";

/** Both photos share one name, so the portrait glides between dashboard and profile. */
export function Portrait({ page }: { page: "dashboard" | "profile" }) {
  const photo = site.photos[page];

  return (
    <ViewTransition name="portrait" share="morph" default="none">
      <Image
        className={`portrait portrait-${page}`}
        src={photo.src}
        alt={`Portrait of ${site.name}`}
        width={photo.width}
        height={photo.height}
        sizes={page === "dashboard" ? "(max-width: 760px) 70vw, 512px" : "288px"}
        preload
      />
    </ViewTransition>
  );
}
