import { CountdownCircleTimer } from "react-countdown-circle-timer";
import { useEffect, useState } from "react";
import playImage from "../../assets/images/survey/play.png";
import pauseImage from "../../assets/images/survey/pause.png";
import contentImage from "../../assets/images/survey/content-file.png";
import recordingImage from "../../assets/images/survey/record.png";
import ProgressBar from "react-customizable-progressbar";
import "./VideoContentItem.css";

export default function VideoContentItem({
  item,
  index,
  counter,
  duration,
  onClick,
  startPlayVideo,
  playerRef,
  playing,
  totalDuration,
  videoPlayed,
  flag,
  onChecked,
}) {
  const [playVideo, setPlayVideo] = useState(playing);
  const [progress, setProgress] = useState(30);
  useEffect(() => {
    if (index !== counter) {
      setProgress(0);
    } else {
      setProgress((videoPlayed / totalDuration) * 100);
    }
  }, [videoPlayed]);

  useEffect(() => {
    setPlayVideo(playing);
  }, [playing]);

  const getIcon = (type) => {
    const audioJSX = () => {
      return (
        <div className="timer-container">
          <div
            className="value header-2 start-training-play-pause-image-container"
            onClick={() => {
              //   setPlayVideo((p) => {
              //     startPlayVideo(!p);
              //     return !p;
              //   });
            }}
          >
            {playVideo ? (
              <img
                src={pauseImage}
                alt="pause"
                className="start-training-pause-image"
              />
            ) : (
              <img
                src={recordingImage}
                alt="pause"
                className="start-training-play-image"
              />
            )}
          </div>
        </div>
      );
    };
    if (type === "video") {
      return (
        <div className="video-content-video-progress-container">
          <ProgressBar
            progress={progress}
            radius={10}
            strokeWidth={2}
            trackStrokeWidth={2}
            strokeColor="#1f6bd9"
          >
            <div className="timer-container timer-play-pause-container">
              <div
                className="value header-2 start-training-play-pause-image-container"
                onClick={() => {
                  setPlayVideo((p) => {
                    startPlayVideo = !p;
                    return !p;
                  });
                }}
              >
                {playVideo ? (
                  <img
                    src={pauseImage}
                    alt="pause"
                    className="start-training-pause-image"
                  />
                ) : (
                  <img
                    src={playImage}
                    alt="pause"
                    className="start-training-play-image"
                  />
                )}
              </div>
            </div>
          </ProgressBar>
        </div>
      );
    }
    if (type === "audio") {
      return (
        <CountdownCircleTimer
          strokeWidth={2}
          size={24}
          isPlaying={playVideo}
          duration={duration}
          colors={[["#1f6bd9"]]}
          onComplete={() => [false]}
          isGrowing
          rotation="counterclockwise"
        >
          {audioJSX}
        </CountdownCircleTimer>
      );
    }
    if (type === "doc") {
      return (
        <div className="timer-container">
          <div className="value header-2 start-training-play-pause-image-container">
            <img
              src={contentImage}
              alt="pause"
              className="start-training-content-image"
            />
          </div>
        </div>
      );
    }
  };

  return (
    <div className="video-content-item-container" >
      <div className="start-training-content-table-list-item">
        <div className="start-training-action-name-container">
          <input type="checkbox" checked={flag === "completed" ? true : false} className="mt-1" style={{ zIndex: "1" }} onChange={(e) => onChecked(e.target.checked)} />
          <div className="d-flex" onClick={onClick}>
            <div className="start-training-action-container my-auto">
              {/* {getIcon(item.type)} */}
              {getIcon("video")}
            </div>
            <h1

              className={`text-3 start-training-list-item-text ${index === counter ? "start-training-active" : ""
                } ${"start-training-video-text"}`}
            // } ${item.type === "video" ? "start-training-video-text" : ""}`}
            >
              {index}: {item?.subSectionTitle}
            </h1>
          </div>
        </div>
        <h1
          className={`text-very-tiny-bold start-training-list-item-text ${index === counter ? "start-training-active" : ""
            }`}
        >
          {item?.duration?.split(":")?.[0] != "00" && item?.duration?.split(":")?.[0] + "hrs"} {item?.duration?.split(":")?.[1] != "00" ? item?.duration?.split(":")?.[1] + "min" : "-"}
        </h1>
      </div>
    </div>
  );
}
