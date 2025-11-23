const particleField = [
  { x: 12, y: 18, size: 4, delay: 0 },
  { x: 25, y: 32, size: 6, delay: 1.2 },
  { x: 40, y: 22, size: 5, delay: 2.4 },
  { x: 58, y: 28, size: 7, delay: 3.5 },
  { x: 78, y: 18, size: 5, delay: 0.8 },
  { x: 66, y: 36, size: 6, delay: 1.6 },
  { x: 84, y: 42, size: 4, delay: 2.8 },
  { x: 72, y: 58, size: 9, delay: 4.2 },
  { x: 54, y: 64, size: 5, delay: 3.1 },
  { x: 36, y: 52, size: 8, delay: 1.9 },
  { x: 20, y: 62, size: 6, delay: 2.7 },
  { x: 12, y: 78, size: 10, delay: 3.8 },
  { x: 32, y: 84, size: 5, delay: 5.2 },
  { x: 48, y: 78, size: 4, delay: 4.4 },
  { x: 60, y: 86, size: 7, delay: 2.3 },
  { x: 78, y: 80, size: 6, delay: 3.6 },
  { x: 88, y: 66, size: 5, delay: 4.9 },
  { x: 8, y: 48, size: 7, delay: 5.4 },
  { x: 18, y: 40, size: 6, delay: 0.6 },
  { x: 90, y: 30, size: 8, delay: 1.4 }
];

function Particles() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particleField.map(({ x, y, size, delay }, index) => (
        <span
          key={index}
          className="particle"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDelay: `${delay}s`
          }}
        />
      ))}
    </div>
  );
}

export default Particles;
