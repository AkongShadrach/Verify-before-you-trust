"use client";

export default function ClosingAtmosphere() {
  return (
    <div className="closing-atmosphere" aria-hidden="true">
      <span className="atmosphere-curve atmosphere-curve-left" />
      <span className="atmosphere-curve atmosphere-curve-center" />
      <span className="atmosphere-curve atmosphere-curve-right" />
      <span className="atmosphere-curve atmosphere-curve-bottom" />
      <span className="atmosphere-curve atmosphere-curve-bridge" />

      <span className="atmosphere-glow atmosphere-glow-left" />
      <span className="atmosphere-glow atmosphere-glow-right" />
      <span className="atmosphere-glow atmosphere-glow-center" />

      {Array.from({ length: 24 }, (_, index) => (
        <span className={`atmosphere-particle atmosphere-particle-${index + 1}`} key={index} />
      ))}

      <style jsx>{`
        .closing-atmosphere {
          position: absolute;
          inset: 0;
          z-index: 1.5;
          pointer-events: none;
          overflow: hidden;
        }

        .atmosphere-curve {
          position: absolute;
          border: 2px solid rgba(244,180,0,.78);
          border-radius: 50%;
          box-shadow:
            0 0 10px rgba(244,180,0,.28),
            0 0 34px rgba(244,180,0,.10);
          opacity: .9;
        }

        /* Large left orbital sweep — deliberately crosses the space between cards. */
        .atmosphere-curve-left {
          width: 980px;
          height: 520px;
          left: -620px;
          top: 20%;
          transform: rotate(-18deg);
        }

        /* Main sweeping orbital line — the signature curve from the reference. */
        .atmosphere-curve-center {
          width: 1320px;
          height: 610px;
          left: -250px;
          top: 35%;
          transform: rotate(-12deg);
          border-width: 3px;
          border-color: rgba(244,180,0,.9);
        }

        .atmosphere-curve-right {
          width: 1080px;
          height: 620px;
          right: -650px;
          top: 43%;
          transform: rotate(18deg);
        }

        .atmosphere-curve-bottom {
          width: 1250px;
          height: 680px;
          left: -80px;
          bottom: -540px;
          transform: rotate(-10deg);
          opacity: .65;
        }

        /* Signature bridge curve: keeps the gold orbital sweep visible between the
           partnership and sponsor panels, matching the approved mobile reference. */
        .atmosphere-curve-bridge {
          width: 1220px;
          height: 520px;
          left: -360px;
          top: 42%;
          transform: rotate(-11deg);
          border-width: 3px;
          border-color: rgba(244,180,0,.92);
          box-shadow:
            0 0 14px rgba(244,180,0,.30),
            0 0 42px rgba(244,180,0,.12);
        }

        .atmosphere-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(244,180,0,.32) 0%,
            rgba(244,180,0,.15) 24%,
            rgba(244,180,0,.055) 48%,
            transparent 72%
          );
          filter: blur(16px);
          animation: atmosphereGlow 7s ease-in-out infinite alternate;
        }

        .atmosphere-glow-left {
          left: -95px;
          top: 27%;
        }

        .atmosphere-glow-right {
          right: -95px;
          top: 49%;
          animation-delay: -3s;
        }

        .atmosphere-glow-center {
          left: 38%;
          top: 39%;
          width: 250px;
          height: 250px;
          opacity: .62;
          animation-delay: -5s;
        }

        .atmosphere-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #f4b400;
          opacity: .58;
          box-shadow:
            0 0 8px rgba(244,180,0,.9),
            0 0 18px rgba(244,180,0,.42);
          animation: atmosphereFloat 6.5s ease-in-out infinite;
        }

        .atmosphere-particle-1 { left: 6%; top: 18%; animation-delay: -.8s; }
        .atmosphere-particle-2 { left: 14%; top: 33%; animation-delay: -3.1s; }
        .atmosphere-particle-3 { left: 24%; top: 44%; animation-delay: -1.9s; }
        .atmosphere-particle-4 { left: 34%; top: 26%; animation-delay: -4.4s; }
        .atmosphere-particle-5 { left: 44%; top: 48%; animation-delay: -2.2s; }
        .atmosphere-particle-6 { left: 54%; top: 31%; animation-delay: -5s; }
        .atmosphere-particle-7 { left: 64%; top: 53%; animation-delay: -1.2s; }
        .atmosphere-particle-8 { left: 74%; top: 23%; animation-delay: -3.7s; }
        .atmosphere-particle-9 { left: 84%; top: 41%; animation-delay: -2.7s; }
        .atmosphere-particle-10 { left: 94%; top: 29%; animation-delay: -.4s; }
        .atmosphere-particle-11 { left: 8%; top: 62%; animation-delay: -4.1s; }
        .atmosphere-particle-12 { left: 18%; top: 71%; animation-delay: -1.5s; }
        .atmosphere-particle-13 { left: 29%; top: 64%; animation-delay: -5.4s; }
        .atmosphere-particle-14 { left: 40%; top: 78%; animation-delay: -2.6s; }
        .atmosphere-particle-15 { left: 52%; top: 68%; animation-delay: -.9s; }
        .atmosphere-particle-16 { left: 63%; top: 82%; animation-delay: -4.8s; }
        .atmosphere-particle-17 { left: 74%; top: 72%; animation-delay: -2s; }
        .atmosphere-particle-18 { left: 87%; top: 64%; animation-delay: -3.3s; }
        .atmosphere-particle-19 { left: 4%; top: 86%; animation-delay: -5.8s; }
        .atmosphere-particle-20 { left: 22%; top: 88%; animation-delay: -1.1s; }
        .atmosphere-particle-21 { left: 47%; top: 91%; animation-delay: -3.9s; }
        .atmosphere-particle-22 { left: 68%; top: 92%; animation-delay: -2.4s; }
        .atmosphere-particle-23 { left: 81%; top: 86%; animation-delay: -4.7s; }
        .atmosphere-particle-24 { left: 96%; top: 78%; animation-delay: -1.7s; }

        @keyframes atmosphereGlow {
          from { transform: translate3d(0,0,0) scale(.82); opacity: .48; }
          to { transform: translate3d(30px,-20px,0) scale(1.16); opacity: .95; }
        }

        @keyframes atmosphereFloat {
          0%, 100% { transform: translate3d(0,10px,0); opacity: .28; }
          50% { transform: translate3d(14px,-26px,0); opacity: .82; }
        }

        @media (max-width: 600px) {
          .atmosphere-curve-left {
            width: 760px;
            height: 410px;
            left: -545px;
            top: 18%;
            border-width: 2px;
          }

          .atmosphere-curve-center {
            width: 980px;
            height: 470px;
            left: -260px;
            top: 32%;
            border-width: 3px;
            transform: rotate(-13deg);
          }

          .atmosphere-curve-right {
            width: 800px;
            height: 470px;
            right: -535px;
            top: 43%;
          }

          .atmosphere-curve-bottom {
            width: 900px;
            height: 500px;
            left: -160px;
            bottom: -400px;
          }

          /* Mobile reference: a clearly visible sweeping orbital line crossing
             the open space between the partnership and sponsor cards. */
          .atmosphere-curve-bridge {
            width: 1180px;
            height: 500px;
            left: -470px;
            top: 40%;
            border-width: 3px;
            border-color: rgba(244,180,0,.96);
            box-shadow:
              0 0 16px rgba(244,180,0,.34),
              0 0 52px rgba(244,180,0,.14);
            transform: rotate(-10deg);
          }

          .atmosphere-glow {
            width: 210px;
            height: 210px;
            filter: blur(15px);
          }

          .atmosphere-glow-left { left: -85px; top: 25%; }
          .atmosphere-glow-right { right: -85px; top: 48%; }
          .atmosphere-glow-center { left: 34%; top: 39%; width: 180px; height: 180px; }

          .atmosphere-particle {
            width: 3px;
            height: 3px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .atmosphere-glow,
          .atmosphere-particle {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
