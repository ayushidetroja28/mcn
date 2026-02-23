import React, { useEffect, useRef } from 'react';

const JWPVideoPlayer = () => {
    const playerRef = useRef(null);

    useEffect(() => {
        if (playerRef.current && typeof window !== "undefined") {
            window.jwplayer(playerRef.current).setup({
                file: "https://cdn.jwplayer.com/manifests/P6oG2wJD.m3u8",
                width: '100%',
                aspectratio: '16:9',
            });
        }
    }, []);

    return <div ref={playerRef}></div>;
};

export default JWPVideoPlayer;