import { Line } from 'react-chartjs-2';
import { useEffect, useState } from "react";
import AudioVisualizer from './AudioVisualizer';
import AudioVisualizer2 from './AudioVisualizer2';
import AudioVisualizer3 from './AudioVisualizer3';
import AudioVisualizer4 from './AudioVisualizer4';
import AudioVisualizer5 from './AudioVisualizer5';

export default function TestSpeechToGraph() {

  const [audioData, setAudioData] = useState(new Uint8Array(0));
  console.log("-----audioData----", audioData);
  useEffect(() => {
    let audioContext;
    let analyser;
    let dataArray;
    let source;

    const startAudioCapture = async () => {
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
        <div>
          <AudioVisualizer audioData={audioData} />
        </div>

      </div>

    </>

  );
}
