import PageHeader from "@/components/PageHeader";
import VideoGallery from "@/components/VideoGallery";
import { channelUrl, videos } from "@/content/videos";

export const metadata = { title: "Media" };

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Media"
        title="Watch and listen"
        intro={`Recordings of ${videos.length} performances, from orchestral premieres to a cappella mass movements.`}
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <nav className="mb-16" aria-label="Channel">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow border-b border-ink/30 pb-0.5 transition-colors hover:border-ink"
          >
            Full channel on YouTube
          </a>
        </nav>

        <div className="max-w-[76rem]">
          <VideoGallery videos={videos} />
        </div>
      </div>
    </>
  );
}
