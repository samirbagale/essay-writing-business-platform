const AnimatedActiveIcon = ({ size = 12, color = '#10B981' }) => {
  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      {/* Static green dot in center */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="6"
            cy="6"
            r="5.5"
            fill="white"
            stroke="white"
            strokeWidth="1"
          />
          <circle cx="6" cy="6" r="4" fill={color} />
        </svg>
      </div>

      {/* First wave - ring shape instead of filled circle */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '2px solid #10B981',
            backgroundColor: 'transparent',
            opacity: 0.8,
            animation: 'ring-wave 2.5s linear infinite',
          }}
        />
      </div>

      {/* Second wave with delay */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '1.5px solid #10B981',
            backgroundColor: 'transparent',
            opacity: 0.6,
            animation: 'ring-wave 2.5s linear infinite 1.25s',
          }}
        />
      </div>

      <style>
        {`
          @keyframes ring-wave {
            0% {
              transform: scale(1);
              opacity: 0.8;
            }
            100% {
              transform: scale(2.5);
              opacity: 0;
            }
          }
        `}
      </style>
    </div>
  );
};

export default AnimatedActiveIcon;
