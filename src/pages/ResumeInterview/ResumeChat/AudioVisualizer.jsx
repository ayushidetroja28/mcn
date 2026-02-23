import React, { useRef, useEffect } from 'react';

const AudioVisualizer = ({ audioData }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const { width, height } = canvas;

        context.clearRect(0, 0, width, height); // Clear the canvas

        context.lineWidth = 2;
        context.strokeStyle = 'rgb(0, 123, 255)'; // Example color
        context.beginPath();

        const sliceWidth = width * 1.0 / audioData.length;
        let x = 0;

        for (const item of audioData) {
            const v = item / 128.0; // Normalize byte value to [0, 2]
            const y = v * height / 2;

            if (x === 0) {
                context.moveTo(x, y);
            } else {
                context.lineTo(x, y);
            }

            x += sliceWidth;
        }

        context.lineTo(canvas.width, canvas.height / 2);
        context.stroke();
    }, [audioData]);

    return (
        <div className='bg-dark d-flex justify-content-center rounded-2' style={{ width: "515px" }}>
            <canvas ref={canvasRef} width="500" height="80" />
        </div>
    );
};

export default AudioVisualizer;