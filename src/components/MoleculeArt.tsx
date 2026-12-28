export default function MoleculeArt() {
  return (
    <div className="molecule-art" aria-label="Animated molecular DNA helix">
      <video
        className="molecule-video"
        src="/videos/Dna.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="video-glow" aria-hidden="true" />

      <div className="art-caption">
        MOLECULAR RESEARCH <span>·</span> DOCUMENTED BY DESIGN
      </div>

      <style>{`
        .molecule-art {
          position: relative;
          width: 100%;
          height: 510px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          perspective: 800px;
        }

        .molecule-video {
          position: relative;
          z-index: 1;
          display: block;
          width: min(100%, 440px);
          height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 0 18px rgba(19, 19, 19, 0.35));
          animation: float-video 6s ease-in-out infinite;
        }

        .video-glow {
          position: absolute;
          z-index: 0;
          width: 270px;
          height: 360px;
          border-radius: 50%;
          background: radial-gradient(
            ellipse,
            rgba(45, 106, 255, 0.25),
            rgba(60, 92, 220, 0.12) 42%,
            transparent 72%
          );
          filter: blur(25px);
          animation: glow-pulse 4s ease-in-out infinite;
          pointer-events: none;
        }

        .art-caption {
          position: absolute;
          z-index: 2;
          bottom: 12px;
          color: #a1abc0;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-align: center;
        }

        .art-caption span {
          color: #83bfff;
        }

        @keyframes float-video {
          0%,
          100% {
            transform: translateY(0) rotateY(-3deg);
          }

          50% {
            transform: translateY(-8px) rotateY(3deg);
          }
        }

        @keyframes glow-pulse {
          0%,
          100% {
            opacity: 0.55;
            transform: scale(0.9);
          }

          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        @media (max-width: 1100px) {
          .molecule-art {
            height: 450px;
          }
        }

        @media (max-width: 850px) {
          .molecule-art {
            height: 380px;
          }
        }

        @media (max-width: 620px) {
          .molecule-art {
            height: 250px;
            margin-top: 12px;
          }

          .molecule-video {
            width: min(100%, 270px);
          }

          .video-glow {
            width: 190px;
            height: 230px;
          }

          .art-caption {
            bottom: 0;
            font-size: 8px;
            letter-spacing: 0.1em;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .molecule-video,
          .video-glow {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}