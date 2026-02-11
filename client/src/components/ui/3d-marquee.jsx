import { cn } from "@/lib/utils";

function MarqueeRow({ images, reverse, speed = 40 }) {
  const duplicated = [...images, ...images];

  return (
    <div
      className={cn(
        "flex gap-4 w-max",
        reverse ? "animate-marquee-right" : "animate-marquee-left"
      )}
      style={{
        animationDuration: `${speed}s`,
      }}
    >
      {duplicated.map((src, idx) => (
        <div
          key={idx}
          className="flex-shrink-0 w-[200px] h-[140px] overflow-hidden"
        >
          <img
            src={src}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

export function ThreeDMarquee({ images, className }) {
  const chunkSize = Math.ceil(images.length / 4);
  const rows = Array.from({ length: 4 }, (_, i) => {
    const start = i * chunkSize;
    const row = images.slice(start, start + chunkSize);
    // If row is too short, repeat images to fill
    while (row.length < 4) {
      row.push(...images.slice(0, 4 - row.length));
    }
    return row;
  });

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div
        className="flex flex-col gap-4 absolute inset-0 items-center justify-center"
        style={{
          transform: "rotateX(35deg) rotateZ(-20deg) scale(1.8)",
          transformOrigin: "center center",
        }}
      >
        {rows.map((row, i) => (
          <MarqueeRow
            key={i}
            images={row}
            reverse={i % 2 === 1}
            speed={35 + i * 8}
          />
        ))}
      </div>
      {/* White overlay for readability */}
      <div className="absolute inset-0 bg-white/85" />
    </div>
  );
}
