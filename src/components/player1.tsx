import { useContext, useRef } from 'react';
import { PlayerContext } from './lib/player_context';

import ReactHlsPlayer from 'react-hls-player';

function Player1({ src, auth: { user, pass } = {} }) {
  const { play } = useContext(PlayerContext);
  const videoRef = useRef()

  return <ReactHlsPlayer
    hlsConfig={{
      xhrSetup: (xhr) => {
        xhr.setRequestHeader('Authorization', 'Basic ' + btoa(user + ":" + pass))
      }
    }}
    playerRef={videoRef}
    playsinline={true}
    controls={true}
    src={src}
    width={'100%'}
    onPlay={() => play(src, videoRef)}
    autoPlay={true}
  />;
}

export default Player1;