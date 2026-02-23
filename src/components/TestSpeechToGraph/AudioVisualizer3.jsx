import React, { useRef, useEffect } from 'react';

const AudioVisualizer3 = ({ audioData }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const { width, height } = canvas;

        const draw = () => {
            context.clearRect(0, 0, width, height); // Clear the canvas before drawing

            // Check for audioData to be non-null and have length
            if (audioData && audioData.length) {
                const barWidth = width / audioData.length;
                let x = 0;

                for (let i = 0; i < audioData.length; i++) {
                    const barHeight = audioData[i] / 255 * height;

                    // Set a color for the bars based on the index
                    const hue = i / audioData.length * 120 + 240; // To create a gradient from red to green
                    context.fillStyle = `hsl(${hue}, 100%, 50%)`;
                    context.fillRect(x, height - barHeight, barWidth - 1, barHeight);
                    x += barWidth;
                }
            } else {
                // No audio data means silence; you can choose what to draw in this case
            }
        };

        draw();
    }, [audioData]); // Redraw when audioData changes

    return <canvas ref={canvasRef} width="600" height="100" />;
};

export default AudioVisualizer3;