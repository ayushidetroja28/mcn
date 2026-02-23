import React, { useEffect, useRef, useState } from 'react';
import AudioVisualizer from './AudioVisualizer';

const UserLiveAnswerWithVoiceGraph = ({ voices, start_state, text, image, isPlay, timer, startRecording }) => {
    const currentPlay = useRef(true);
    const [audioData, setAudioData] = useState(new Uint8Array(0));

    let audioContext;
    let analyser;
    let dataArray;
    let source;
    let stream;

    useEffect(() => {
        if (start_state) {
            const startAudioCapture = async () => {
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                startRecording();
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
                stream && stream.getAudioTracks()?.[0].stop();
            };
        } else {
            source && source.disconnect();
            analyser && analyser.disconnect();
            audioContext && audioContext.close();
            stream && stream.getAudioTracks()?.[0].stop();
        }
    }, [start_state])

    const onClickStart = () => {
        if (text?.length > 0) {
            isPlay.current = false;
            currentPlay.current = false;
            startAudioCapture();
            try {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.voice = voices;
                utterance.onend = () => {
                    isPlay.current = true;
                    currentPlay.current = true;
                    source && source.disconnect();
                    analyser && analyser.disconnect();
                    audioContext && audioContext.close();
                    stream.getAudioTracks()?.[0].stop();
                };
                speechSynthesis.speak(utterance);
            } catch (error) {
                console.error('Speech synthesis error:', error);
            }
        }
    }

    const startAudioCapture = async () => {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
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

    const dummyImage = (firstname, lastname) => {
        return firstname?.charAt(0)?.toUpperCase() + lastname?.charAt(0)?.toUpperCase() || "M"
    }

    return (
        <div className='d-flex'>
            <div>
                <div className='d-flex justify-content-center align-items-center'>
                    {image?.profile_photo ? <img
                        alt=""
                        className="rounded-5 border-3 border-dark border-opacity-50 border  object-fit-cover"
                        src={image?.profile_photo}
                        height="45"
                        width="45"
                    /> : <div
                        style={{ padding: "4px 6px", height: "36px", width: "36px" }}
                        className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary"
                        src={image?.profile_photo}>
                        {dummyImage(image?.first_name, image?.last_name)}
                    </div>}
                </div>
                {timer && <div className='py-1 mt-2 fw-bold text-primary text-center'>
                    {timer}
                </div>}
            </div>

            {/* {(!start_state && text) && <img
                alt=""
                className="ms-3 mt-2 cursor-pointer"
                src={playButton(isPlay.current)}
                height="24"
                width="24"
                onClick={() => isPlay.current && onClickStart()}
            />} */}

            <div className='ms-3'>
                <div className="other-feedback-textarea">
                    <textarea style={{ height: "75px" }} disabled key="random1" name="displayName" className="other-feedback" defaultValue={text} />
                </div>
                {(start_state) && <div>
                    <AudioVisualizer audioData={audioData} />
                </div>}
                {/* {(!currentPlay.current && !isPlay.current) && <div>
                    <AudioVisualizer audioData={audioData} />
                </div>} */}
            </div>
        </div>
    )
}

export default UserLiveAnswerWithVoiceGraph