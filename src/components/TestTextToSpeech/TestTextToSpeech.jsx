import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import useClipboard from "react-use-clipboard";
import { useEffect, useState } from "react";
import AudioVisualizer from '../TestSpeechToGraph/AudioVisualizer';

export default function TestTextToSpeech() {

  const synth = window.speechSynthesis;
  const [voices, setVoices] = useState([]);
  const data = ['Microsoft David - English (United States)', 'Microsoft Ravi - English (India)', 'Microsoft Heera - English (India)', 'Microsoft Mark - English (United States)', 'Microsoft Zira - English (United States)', 'Google US English', 'Google UK English Female', 'Google UK English Male']
  useEffect(() => {
    const populateVoices = () => {
      const synthVoices = synth.getVoices();
      setVoices(synthVoices);
    };

    if (synth.onvoiceschanged !== undefined) {
      populateVoices();
      synth.onvoiceschanged = populateVoices;
    }

    return () => {
      synth.onvoiceschanged = null;
    };
  }, [synth]);

  // console.log("-----voices-----", voices);

  const [text, setText] = useState('My name is Ayushi Kanjiya. In my previous role at Copieux Techknowledge Analytics, I was a Data Analyst. I was responsible for collecting, cleaning, and interpreting large data sets to help drive strategic business decisions. In my most recent project, I worked on a data analysis project for a major client. I was responsible for analyzing customer behavior data, identifying trends, and providing actionable insights to improve customer engagement and retention. I collaborated with cross-functional teams, including product, marketing, and engineering, to implement data-driven solutions that led to a 10% increase in customer retention and a 5% increase in revenue.');

  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voices.find(voice => voice.name === 'Google UK English Female');
    utterance.onend = () => {
      console.log('Speech has ended');
      // You can perform additional actions here when the speech ends
    };
    speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    speechSynthesis.cancel();
  };

  const [audioData, setAudioData] = useState(new Uint8Array(0));

  useEffect(() => {
    let audioContext;
    let analyser;
    let dataArray;
    let source;

    const startAudioCapture = async () => {
      try {
        // This assumes that the audio output of SpeechSynthesisUtterance goes through the default device
        // and that the browser will allow capturing it, which may not be the case.
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        source = audioContext.createMediaStreamSource(stream);
        source.connect(analyser);
        dataArray = new Uint8Array(analyser.frequencyBinCount);

        const updateAudioData = () => {
          analyser.getByteTimeDomainData(dataArray);
          setAudioData([...dataArray]);
          requestAnimationFrame(updateAudioData);
        };

        updateAudioData();
      } catch (e) {
        console.error('Error capturing audio:', e);
      }
    };

    startAudioCapture();

    return () => {
      source && source.disconnect();
      analyser && analyser.disconnect();
      audioContext && audioContext.close();
    };
  }, []);

  return (
    <>
      <div className="container">
        <h2>Text to Speech Converter</h2>
        <br />
        <p>A React hook that converts speech from the microphone to text and makes it available to your React
          components.</p>

        <div>
          <textarea
            style={{ height: "300px", width: "600px" }}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to speak"
          ></textarea>
        </div>
        <button onClick={handleSpeak}>Speak</button>
        <button onClick={handleStop}>Stop Speak</button>
        <AudioVisualizer audioData={audioData} />
      </div>

    </>

  );
}
