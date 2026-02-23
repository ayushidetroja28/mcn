import React, { useRef, useEffect } from 'react';


const AudioVisualizer2 = ({ audioData }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const { width, height } = canvas;
        context.clearRect(0, 0, width, height); // Clear the canvas

        const barWidth = (width / audioData.length) * 2.5;
        let barHeight;
        let x = 0;

        for (const item of audioData) {
            barHeight = item; // The height can be scaled based on the canvas height

            context.fillStyle = `rgb(${item + 100},50,50)`; // Color can be made dynamic
            context.fillRect(x, height - barHeight / 2, barWidth, barHeight / 2);

            x += barWidth + 1; // Spacing between bars
        }
    }, [audioData]);

    return (
        <canvas ref={canvasRef} width="600" height="100" />
    );
};

export default AudioVisualizer2;