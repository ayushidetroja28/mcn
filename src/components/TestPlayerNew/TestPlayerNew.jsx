import { useState, useRef, useCallback } from "react";
import ReactPlayer from "react-player";

export default function TestPlayerNew() {
  const playerRef = useRef();
  const active = useRef(0);

  const [playing, setPlaying] = useState(true);
  let data = [{ start: 10, end: 20 }, { start: 30, end: 40 }, { start: 50, end: 60 }]
  console.log("---active---", active.current);

  function refresh() {
    let time = playerRef.current.getCurrentTime();
    console.log("ran", "-----", Math.trunc(time), "------", active.current);
    if (Math.trunc(time) == data?.[active.current]?.end) {
      if (data?.length - 1 > active.current) {
        playerRef.current.seekTo(data?.[active.current + 1]?.start, "seconds");
        active.current = active.current + 1;
      } else {
        setPlaying(false);
      }
    }
    setTimeout(refresh, 1000);
  }

  const onReady = useCallback(() => {
    playerRef.current.seekTo(data?.[active.current]?.start || 0, "seconds");
    console.log(playerRef.current);
    // initial call, or just call refresh directly
    setTimeout(() => refresh(), 1000);
  }, [playerRef.current]);

  return (
    <div className="test-player-container">
      {/* <ReactPlayer 
        url="https://www.youtube.com/watch?v=Sq7lQVEN7dY&ab_channel=TheMidnight-Topic?&start=15&end=20"
      /> */}
      <ReactPlayer
        ref={playerRef}
        url="https://www.youtube.com/watch?v=DWgzHbglNIo"
        // url="https://vimeo.com/379049079"
        playing={playing}
        width="100%"
        // height="100%"
        on
        controls={true}
        onReady={onReady}
      />
    </div>
  );
}
