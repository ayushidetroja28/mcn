import React, { useRef, useEffect } from 'react';

const styles = {
  videoContainer: {
    width: '300px',
    height: '300px'
  },
  videoElement: {
    width: '300px',
    height: '300px'
  }
};

const GroupCallVideo2 = ({ stream }) => {
  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current && stream) {
      const remoteGroupCallVideo = videoRef.current;
      try {
        remoteGroupCallVideo.srcObject = stream;
      } catch (error) {
        remoteGroupCallVideo.src = window.URL.createObjectURL(stream);
      }

      remoteGroupCallVideo.onloadedmetadata = () => {
        remoteGroupCallVideo.play().catch(error => {
          console.log("--onloadedmetadata--", error)
        });
      };
      remoteGroupCallVideo.oncanplay = () => {
        remoteGroupCallVideo.play().catch(error => {
          console.log("--oncanplay--", error)

        });
      };
    }
  }, [stream]);

  return (
    // <div>
    <video ref={videoRef} playsInline style={styles.videoElement} />
    // </div>
  );
};

export default GroupCallVideo2;
