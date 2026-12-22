import { Section } from "@/components/Section"
import {
  placeholderVideoPoster,
  placeholderVideoSrc,
  VideoSlot,
} from "@/components/VideoSlot"

export function IntroductionVideo() {
  return (
    <Section id="meet-zenom" title="Meet Zenom">
      <figure className="editorial-intro-video">
        <VideoSlot
          title="Meet Zenom"
          variant="content"
          src={placeholderVideoSrc}
          poster={placeholderVideoPoster}
        />
        <figcaption className="editorial-video-caption">
          Three-second placeholder · Replace with Zenom&apos;s introduction
        </figcaption>
      </figure>
    </Section>
  )
}
