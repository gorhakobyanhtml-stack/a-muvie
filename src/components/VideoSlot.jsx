function getVideoType(url) {
  const ytMatch = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (ytMatch && (url.includes("youtube.com") || url.includes("youtu.be"))) {
    return { type: "iframe", src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }

  // Եթե ուղիղ վիդեո ֆայլ է (.mp4, .webm, .ogg)
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { type: "video", src: url };
  }

  // Մնացած բոլոր դեպքերում (օրինակ՝ stellarconductornexus.com/embed/...) բացում ենք iframe-ով
  return { type: "iframe", src: url };
}

export default function VideoSlot({ movie }) {
  const url = movie.video?.trim();

  if (!url) {
    return (
      <div className="video video--empty">
        <div className="video__play" aria-hidden="true" />
        <p>SOON</p>
      </div>
    );
  }

  const player = getVideoType(url);

  return (
    <div className="video">
      {player.type === "iframe" ? (
        <iframe
          src={player.src}
          title={movie.title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <video src={player.src} controls />
      )}
    </div>
  );
}
