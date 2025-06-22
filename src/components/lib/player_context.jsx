import { createContext, useState } from "react";

export const PlayerContext = createContext({
  play: (playerId) => true,
});

function PlayerProvider({ children }) {
  // store the id of the current playing player
  const [playing, setPlaying] = useState({ id: '', ref: null });

  // set playing to the given id
  const play = (id, ref) => {
    playing?.ref?.current?.pause?.()
    setPlaying({ id, ref })
  };

  return (
    <PlayerContext.Provider value={{ play }}>
      {children}
    </PlayerContext.Provider>
  )
}

export default PlayerProvider;