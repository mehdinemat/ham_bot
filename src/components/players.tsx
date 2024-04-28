import { useContext, useRef, useState, useEffect } from 'react';
import { PlayerContext } from './lib/player_context';
import ReactHlsPlayer from 'react-hls-player';
import { StringParam, useQueryParams, withDefault } from 'use-query-params';

function Player({ src: initialSrc, auth: { user, pass } = {} }) {

  const [filters, setFilters] = useQueryParams({
    toggle: withDefault(StringParam, 'false')
  })

  const { play } = useContext(PlayerContext);
  const videoRef = useRef();
  const [retryCount, setRetryCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [streamSrc, setStreamSrc] = useState(initialSrc);  // Manage streaming URL


  useEffect(() => {
    setStreamSrc(null);  // Stop the stream
    setIsPlaying(false);

    setTimeout(() => {
      setStreamSrc(initialSrc);  // Start the stream
      setIsPlaying(true);
    }, 1000)

  }, [filters.toggle])

  const handlePlay = () => {
    setIsPlaying(true);
    play(streamSrc, videoRef);
  };

  const handleError = () => {
    console.log('Stream error detected, attempting to reload.');
    setIsPlaying(false);
  };

  return (
    <>
      <ReactHlsPlayer
        playerRef={videoRef}
        playsinline
        controls
        src={streamSrc}
        width="100%"
        onPlay={handlePlay}
        autoPlay
        muted
        onError={handleError}
      />
    </>
  );
}

export default Player;
