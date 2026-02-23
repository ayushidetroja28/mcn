import React, { useState, useEffect, useRef } from 'react';
// import Vimeo from '@vimeo/player';
import ReactPlayer from 'react-player';

export default function TestPLayer() {

  const videoId = '1042710443'; // Replace with your Vimeo video ID
  // or
  const videoUrl = 'https://player.vimeo.com/video/1042710443'; // Replace with your Vimeo video URL

  const [audioSrc, setAudioSrc] = useState(null);
  const playerRef = useRef(null);

  // useEffect(() => {
  //   const player = new Vimeo(playerRef.current, {
  //     id: videoId, // Use id or url based on your preference
  //     url: videoUrl,
  //     width: 640,
  //   });

  //   player.ready().then(() => {
  //     player.getAudioTracks().then(audioTracks => {
  //       if (audioTracks && audioTracks.length > 0) {
  //         // Assuming you want the first audio track
  //         player.getAudioTrack(audioTracks[0].language).then(track => {
  //           setAudioSrc(track.download[0].link);
  //         });
  //       }
  //     });
  //   });

  //   return () => {
  //     player.destroy();
  //   };
  // }, [videoId, videoUrl]);

  return (
    <div className="test-player-container">
      <div>
        <div ref={playerRef}></div>
        {audioSrc && (
          <ReactPlayer url={audioSrc} controls />
        )}
      </div>


    </div>
  );
}
