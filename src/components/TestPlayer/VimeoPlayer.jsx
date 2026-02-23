import React, { useEffect, useState } from "react";
// import Player from "@vimeo/player";

const VimeoPlayer = () => {
    const [textTracks, setTextTracks] = useState([]);

    // useEffect(() => {
    //     const iframe = document.getElementById("vimeo-player");
    //     const player = new Player(iframe);
    //     console.log("---player------", player);

    //     // Fetch available captions (text tracks)
    //     player.getTextTracks().then((tracks) => {
    //         console.log("Text Tracks:", tracks);
    //         setTextTracks(tracks);
    //     }).catch((error) => {
    //         console.error("Error fetching text tracks:", error);
    //     });

    //     return () => player.destroy();
    // }, []);

    return (
        <div>
            <iframe
                id="vimeo-player"
                src="https://player.vimeo.com/video/1042710443"
                width="100%"
                height="500"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Vimeo Player"
            ></iframe>

            {textTracks.length > 0 && (
                <ul>
                    {textTracks.map((track) => (
                        <li key={track.language}>
                            {track.label} ({track.language})
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default VimeoPlayer;
