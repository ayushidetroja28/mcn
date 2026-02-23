import React, { useRef, useEffect } from 'react';

const AudioVisualizer4 = ({ audioData }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const { width, height } = canvas;

        const draw = () => {
            context.clearRect(0, 0, width, height); // Clear the canvas before drawing

            if (audioData && audioData.length) {
                const barWidth = (width / audioData.length);
                let x = 0;

                for (let i = 0; i < audioData.length; i++) {
                    const barHeight = audioData[i] / 255 * height;

                    // Create gradient based on the value of the bar
                    const gradient = context.createLinearGradient(0, height - barHeight, 0, height);
                    gradient.addColorStop(0, `hsl(${(i / audioData.length * 40) + 200}, 100%, 50%)`);
                    gradient.addColorStop(1, `hsl(${(i / audioData.length * 40) + 200}, 100%, 20%)`);
                    context.fillStyle = gradient;

                    context.fillRect(x, height - barHeight, barWidth, barHeight); // Draw the bar
                    x += barWidth;
                }
            } else {
                // Draw a flat line if no audio data is present
                context.fillStyle = '#CCC';
                context.fillRect(0, height / 2, width, 1);
            }
        };

        draw();
    }, [audioData]); // Redraw when audioData changes

    return <canvas ref={canvasRef} width="1024" height="100" />;
};

export default AudioVisualizer4;