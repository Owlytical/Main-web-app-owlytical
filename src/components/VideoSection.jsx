import { useCallback, useEffect, useRef, useState } from 'react';

export default function VideoSection() {
  const videoRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackError, setPlaybackError] = useState('');

  const playVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {
      setIsPlaying(false);
      setPlaybackError('The video could not be played. Please try again.');
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!video || reducedMotion) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (userPausedRef.current) return;
          if (entry.isIntersecting) {
            playVideo();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [playVideo]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      playVideo();
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted && video.paused) {
      userPausedRef.current = false;
      playVideo();
    }
  };

  const playWithSound = () => {
    const video = videoRef.current;
    if (!video) return;

    userPausedRef.current = false;
    video.muted = false;
    video.currentTime = 0;
    setIsMuted(false);
    playVideo();
  };

  const showPlayOverlay = !isPlaying && isMuted;

  return (
    <section className="sec wrap" id="video" aria-labelledby="vid-h">
      <span className="eb rv">See it in action</span>
      <h2 id="vid-h" className="rv">
        Meet your AI agent team
      </h2>
      <p className="sub rv">
        Watch each AI agent at work: leads, support, finance, stock, HR and
        reports, in one minute.
      </p>
      <div className="vwrap rv">
        <video
          ref={videoRef}
          muted
          playsInline
          loop
          preload="none"
          poster="/assets/img/agents-poster.jpg"
          aria-label="One minute video of the OWLytical AI agents at work"
          onPlay={() => {
            setIsPlaying(true);
            setPlaybackError('');
          }}
          onPause={() => setIsPlaying(false)}
          onError={() =>
            setPlaybackError('The video could not be loaded. Please try again.')
          }
          onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
        >
          <source
            src="/assets/video/owlytical-ai-agents-720p.mp4"
            type="video/mp4"
          />
        </video>
        <button
          className={`vbig${showPlayOverlay ? '' : ' hide'}`}
          id="vbig"
          type="button"
          aria-label="Play video with sound"
          onClick={playWithSound}
        >
          <span aria-hidden="true">▶</span>
        </button>
        <div className="vctl">
          <button id="vplay" type="button" onClick={togglePlayback}>
            {isPlaying ? '❚❚ Pause' : '▶ Play'}
          </button>
          <button id="vsound" type="button" onClick={toggleSound}>
            {isMuted ? '🔇 Sound off' : '🔊 Sound on'}
          </button>
        </div>
      </div>
      {playbackError && (
        <p className="video-error" role="status">
          {playbackError}
        </p>
      )}
    </section>
  );
}
