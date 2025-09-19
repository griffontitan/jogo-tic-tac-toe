import React, { useRef, useState } from "react";
import Game from "./game.js";
import { Box } from "@mui/material";
import backgroundMusic from "./assets/song.mp3";

export default function App() {
  // parte pra mudar a musica
  const audioRef = useRef(null);
  const [musicStarted, setMusicStarted] = useState(false);
  const tryStartMusic = () => {
    if (!musicStarted && audioRef.current) {
      audioRef.current.play().then(() => {
        setMusicStarted(true);
      });
    }
  };

  return (
    <Box
      onClick={tryStartMusic}
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <audio
        ref={audioRef}
        src={backgroundMusic}
        loop
        style={{ display: "none" }}
      />

      <Game />
    </Box>
  );
}
