import React, { useEffect, useRef, useState } from 'react'
import { PLAY_DISABLE, PLAY_ENABLE } from '../../../assets'
import AudioVisualizer from './AudioVisualizer';

const AnswerWithVoiceGraph = ({ voices, text, image, isPlay, start_play, setDisable, timer, isAvatar, item, name, handleSpeak }) => {
    const flow = localStorage.getItem('flow');
    const currentPlay = useRef(true);
    const audioRef = React.createRef();
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioData, setAudioData] = useState(new Uint8Array(0));
    let audioContext;
    let analyser;
    let dataArray;
    let source;
    let stream;
    let url = isAvatar === false ? item?.answer_audio : "";

    const playButton = (e) => (
        PLAY_ENABLE
    )

    const onClickStart = () => {
        if (flow === 'heygen') {
            if (name === "AI") {
                handleSpeak(text, "no");
            } else {
                if (isAvatar === false) {
                    const audio = audioRef.current;
                    if (isPlaying) {
                        isPlay.current = true;
                        currentPlay.current = true;
                        audio?.stop();
                    } else {
                        isPlay.current = false;
                        currentPlay.current = false;
                        audio?.play();
                    }
                    setIsPlaying(!isPlaying);
                } else {
                    handleSpeak && handleSpeak(text, "no");
                }

            }
        } else {
            if (isAvatar === false) {
                const audio = audioRef.current;
                if (isPlaying) {
                    isPlay.current = true;
                    currentPlay.current = true;
                    audio?.stop();
                } else {
                    isPlay.current = false;
                    currentPlay.current = false;
                    audio?.play();
                }
                setIsPlaying(!isPlaying);
            } else {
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
                            setDisable && setDisable(false);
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

    useEffect(() => {
        if (start_play === true) {
            setDisable(true);
            onClickStart();
        }
    }, [start_play])

    const dummyImage = (firstname, lastname) => {
        return firstname?.charAt(0)?.toUpperCase() + lastname?.charAt(0)?.toUpperCase() || "M"
    }

    const handleEnded = () => {
        setIsPlaying(false); // Reset play state when audio ends
        isPlay.current = true;
        currentPlay.current = true;
    };

    return (
        <div className='d-flex'>
            <div>
                <div className='d-flex justify-content-center align-items-center'>
                    {(name === "AI" && flow === 'heygen') ? <img
                        alt=""
                        className="rounded-5 border-3 border-dark border-opacity-50 border  object-fit-cover"
                        src={image}
                        height="45"
                        width="45"
                    /> : (name === "AI" && !flow) ?
                        <div
                            style={{ padding: "4px 6px", height: "36px", width: "36px" }}
                            className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary">
                            {dummyImage("A", "I")}
                        </div>
                        : isAvatar ? <img
                            // {name === "AI" ? <div
                            //     style={{ padding: "4px 6px", height: "36px", width: "36px" }}
                            //     className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary">
                            //     {dummyImage("A", "I")}
                            // </div> : isAvatar ? <img
                            alt=""
                            className="rounded-5 border-3 border-dark border-opacity-50 border  object-fit-cover"
                            src={image}
                            height="45"
                            width="45"
                        /> : (image?.profile_photo ? <img
                            alt=""
                            className="rounded-5 border-3 border-dark border-opacity-50 border  object-fit-cover"
                            src={image?.profile_photo}
                            height="45"
                            width="45"
                        /> : <div
                            style={{ padding: "4px 6px", height: "36px", width: "36px" }}
                            className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary">
                            {dummyImage(image?.first_name, image?.last_name)}
                        </div>)}

                </div>
                {timer && <div className='py-1 mt-2 fw-bold text-primary text-center'>
                    {timer}
                </div>}
            </div>

            <img
                alt=""
                className="mx-3 mt-2 cursor-pointer"
                src={playButton(isPlay.current)}
                height="24"
                width="24"
                onClick={() => isPlay.current && onClickStart()}
            />
            {url && <audio ref={audioRef} src={url} onEnded={handleEnded}></audio>}
            <div className=''>
                <div className="other-feedback-textarea">
                    <textarea style={{ height: "75px" }} disabled key="random1" name="displayName" className="other-feedback" defaultValue={text} />
                </div>
                {/* {isAvatar === true && ((!currentPlay.current && !isPlay.current) && <div>
                    <AudioVisualizer audioData={audioData} />
                </div>)} */}
            </div>
        </div>
    )
}

export default AnswerWithVoiceGraph