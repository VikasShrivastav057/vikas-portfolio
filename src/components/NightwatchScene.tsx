import Image from "next/image";

export default function NightwatchScene() {
  return (
    <div className="nightwatch-scene" aria-hidden="true">
      <Image src="/work/team-meeting.webp" alt="" className="nightwatch-image" fill sizes="100vw" priority />
      <div className="nightwatch-vignette" />
    </div>
  );
}
