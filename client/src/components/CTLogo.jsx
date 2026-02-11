export default function CTLogo({ size = 48, className = '' }) {
  const fontSize = size * 0.48;
  const overlap = size * -0.08;

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size * 1.3,
      }}
    >
      <div
        className="relative border-[1.5px] border-current flex items-center justify-center"
        style={{
          width: size,
          height: size * 1.3,
          borderRadius: '50%',
        }}
      >
        <div
          className="flex items-baseline select-none"
          style={{ marginTop: size * 0.02 }}
        >
          <span
            className="font-display italic leading-none"
            style={{ fontSize, letterSpacing: '0.01em' }}
          >
            C
          </span>
          <span
            className="font-display italic leading-none"
            style={{ fontSize, marginLeft: overlap }}
          >
            T
          </span>
        </div>
      </div>
    </div>
  );
}
