import { useContext, useRef } from 'react';
import { PlayerContext } from './lib/player_context';

import ReactHlsPlayer from 'react-hls-player';
import { Box } from '@chakra-ui/react';

function Player1({ src, auth: { user, pass } = {}, width = '100%' }) {
  const { play } = useContext(PlayerContext);
  const videoRef = useRef()

  return <ReactHlsPlayer
    playerRef={videoRef}
    playsInline={true}
    controls={true}
    src={src}
    width={width}
    height="100%"
    muted={true}
    style={{ objectFit: 'cover', borderRadius: '15px', borderBottomRightRadius: '0', borderBottomLeftRadius: '0' }} // or 'contain' based on your needs
    onPlay={() => play(src, videoRef)}
    autoPlay={true}
  />
}

export default Player1;