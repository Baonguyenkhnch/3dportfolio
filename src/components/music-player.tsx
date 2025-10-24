import React, { useState, useRef, useEffect } from 'react';

interface Track {
  name: string;
  artist: string;
  url: string;
  cover: string;
}

const tracks: Track[] = [
  {
    name: "Lofi Coding",
    artist: "Chill Beats",
    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav", // Placeholder - you can replace with actual music URLs
    cover: "🎵"
  },
  {
    name: "Focus Mode",
    artist: "Study Music",
    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    cover: "🎧"
  },
  {
    name: "Relaxing Vibes",
    artist: "Ambient Sounds",
    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    cover: "🌊"
  }
];

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    const next = (currentTrack + 1) % tracks.length;
    setCurrentTrack(next);
    if (isPlaying) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
  };

  const prevTrack = () => {
    const prev = currentTrack === 0 ? tracks.length - 1 : currentTrack - 1;
    setCurrentTrack(prev);
    if (isPlaying) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2"
        title="Mở nhạc nền"
      >
        <span>{isPlaying ? '🎵' : '🔇'}</span>
        <span className="hidden sm:inline">Music</span>
      </button>
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={tracks[currentTrack].url}
        onEnded={nextTrack}
        loop={false}
      />
      
      <div className="fixed bottom-6 left-6 z-50 bg-gray-800 rounded-2xl p-4 shadow-2xl border border-gray-600 min-w-[300px]">
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-white font-semibold">🎵 Music Player</h4>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="text-center mb-4">
          <div className="text-4xl mb-2">{tracks[currentTrack].cover}</div>
          <h5 className="text-white font-medium">{tracks[currentTrack].name}</h5>
          <p className="text-gray-400 text-sm">{tracks[currentTrack].artist}</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-4">
          <button
            onClick={prevTrack}
            className="text-white hover:text-blue-400 transition-colors"
            title="Bài trước"
          >
            ⏮️
          </button>
          
          <button
            onClick={togglePlay}
            className="bg-blue-600 hover:bg-blue-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            title={isPlaying ? "Tạm dừng" : "Phát"}
          >
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          
          <button
            onClick={nextTrack}
            className="text-white hover:text-blue-400 transition-colors"
            title="Bài tiếp"
          >
            ⏭️
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm">🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1"
          />
          <span className="text-gray-400 text-sm">{Math.round(volume * 100)}%</span>
        </div>

        <div className="mt-3 text-center">
          <p className="text-xs text-gray-500">
            Track {currentTrack + 1} of {tracks.length}
          </p>
        </div>
      </div>
    </>
  );
};

export default MusicPlayer;

