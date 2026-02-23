import { useEffect, useRef, useState } from "react";
import ReactPlayer from 'react-player';


export default function TestVideoToText() {
  const playerRef = useRef(null);
  const recognitionRef = useRef(null);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Your browser does not support the Web Speech API');
      return;
    }

    // Initialize recognition once
    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + ' ';
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      setTranscript(prevTranscript => prevTranscript + finalTranscript + interimTranscript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error detected: ' + event.error);
      if (event.error === 'no-speech' || event.error === 'audio-capture') {
        recognition.stop();
        recognition.start();
      }
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, []);

  const handlePlay = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
  };

  const handlePause = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleEnded = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };
  return (
    <>

      <ReactPlayer
        ref={playerRef}
        url="https://www.youtube.com/watch?v=Ch7VAUhQanw&ab_channel=myCareerNex"
        controls
        width="600px"
        height="400px"
        onReady={() => console.log('Player is ready')}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
      />
      <div>
        <h3>Transcript</h3>
        <p>{transcript}</p>
      </div>

    </>

  );
}
