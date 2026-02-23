import React, { useRef, useEffect } from 'react';

const AudioVisualizer5 = ({ audioData }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const { width, height } = canvas;

        // Clear the entire canvas to ensure we're starting with a blank slate
        context.clearRect(0, 0, width, height);
        context.fillStyle = 'white'; // Set to white if the canvas default is not white
        context.fillRect(0, 0, width, height);

        // Set the spacing between bars
        const spacing = 2; // The space in pixels between bars
        // Calculate the width for each bar, leaving space for the gaps
        const barWidth = (width - (audioData.length - 1) * spacing) / audioData.length;

        // Draw the bars
        let x = 0; // Start x at 0
        for (let i = 0; i < audioData.length; i++) {
            const barHeight = audioData[i] / 255 * height;

            // Set a color for the bars based on the index
            const hue = (i / audioData.length) * 120 + 240; // Create a gradient from red to green
            context.fillStyle = `hsl(${hue}, 100%, 50%)`;
            context.fillRect(x, height - barHeight, barWidth, barHeight);

            // Increment x by the width of the bar plus the spacing
            x += barWidth + spacing;
        }
    }, [audioData]); // Redraw when audioData changes

    return (
        <canvas ref={canvasRef} width="935" height="198" />
    );
};

export default AudioVisualizer5;