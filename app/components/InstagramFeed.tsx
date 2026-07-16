export default function InstagramFeed() {
  return (
    <div className="flex w-full max-w-[1240px] flex-col items-center gap-4">
      <p className="font-body text-[11px] tracking-[0.3em] text-electric-white/40">
        FOLLOW THE JOURNEY —{" "}
        <a
          href="https://www.instagram.com/m0.niang"
          target="_blank"
          rel="noopener noreferrer"
          className="text-voltage-gold hover:text-electric-yellow"
        >
          @m0.niang
        </a>
      </p>
      <div className="w-full max-w-[640px] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
        <iframe
          src="https://snapwidget.com/embed/1127198"
          title="Posts from Instagram"
          frameBorder="0"
          scrolling="no"
          style={{
            border: "none",
            overflow: "hidden",
            display: "block",
            width: "100%",
            aspectRatio: "480 / 160",
          }}
        />
      </div>
    </div>
  );
}
