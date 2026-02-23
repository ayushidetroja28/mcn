import { useEffect, useState } from "react";
import ReactPlayer from 'react-player';


export default function TestSpeechToText() {
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang='';
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0])
          .map((result) => result.transcript)
          .join('');
        const amplitude = transcript?.length;
        console.log("-------amplitude------", amplitude);
        setText(transcript);
      };
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);

      if (isListening) {
        recognition.start();
      } else {
        recognition.stop();
      }

      return () => {
        recognition.stop();
      };
    }
  }, [isListening]);
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    setIsListening(!isPlaying);
  };

  return (
    <>
      <div className="container">
        <h2>Speech to Text Converter</h2>
        <br />
        <p>A React hook that converts speech from the microphone to text and makes it available to your React
          components.</p>

        <div>

          <button onClick={handlePlayPause}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <ReactPlayer
            url='https://youtu.be/vacGRuHDtO0'
            playing={isPlaying}
            controls
          />
          <div>
            <h3>Transcribed Text:</h3>
            <p>{text}</p>
          </div>
          <button onClick={() => setIsListening((prev) => !prev)}>
            {isListening ? 'Stop Listening' : 'Start Listening'}
          </button>
          <p>{text}</p>
        </div>

      </div>

    </>

  );
}
