import React, { useEffect, useRef, useState } from 'react';
import WebRTCDiagnosticTool from '../../pages/Sessions/Start/WebRTCDiagnosticTool';


const PptToPdf = () => {
    const [file, setFile] = useState(null);

    // const handleFileChange = (e) => {
    //     setFile(e.target.files[0]);
    // };

    // const convertToPdf = async () => {
    //     if (!file) return;

    //     // Convert the PPTX file to slides using PptxGenJS
    //     const pptx = new PptxGenJS();

    //     // Load the file (this step is conceptual; PptxGenJS does not natively support reading PPTX files)
    //     const reader = new FileReader();
    //     reader.onload = (event) => {
    //         // Here you would parse the file and create slides, but this is not supported natively by PptxGenJS
    //         // This is a conceptual step. You would need a library that can read PPTX content (which is currently server-side only)

    //         // Create a PDF from the slides (placeholder functionality)
    //         const pdf = new jsPDF();

    //         // Assuming each slide is an image (as a workaround):
    //         pdf.text(10, 10, "Placeholder for PPT Slide 1");
    //         pdf.text(10, 30, "Placeholder for PPT Slide 2");

    //         pdf.save('output.pdf');
    //     };

    //     reader.readAsArrayBuffer(file);
    // };

    // const [transcript, setTranscript] = useState('');

    // const handleFileChange2 = async (e) => {
    //     const file = e.target.files[0];
    //     if (file && file.name.endsWith('.pptx')) {
    //         const reader = new FileReader();

    //         reader.onload = async (event) => {
    //             const arrayBuffer = event.target.result;
    //             const zip = new JSZip();

    //             try {
    //                 const pptx = await zip.loadAsync(arrayBuffer);
    //                 const slides = pptx.folder('ppt/slides');
    //                 const slideTexts = [];

    //                 for (const slideFileName of Object.keys(slides.files)) {
    //                     const slideXml = await slides.files[slideFileName].async('text');
    //                     const slideJson = await parseStringPromise(slideXml);
    //                     const slideText = extractTextFromSlide(slideJson);
    //                     slideTexts.push(slideText);
    //                 }

    //                 setTranscript(slideTexts.join('\n\n'));
    //             } catch (error) {
    //                 console.error('Error processing PPTX file:', error);
    //             }
    //         };

    //         reader.readAsArrayBuffer(file);
    //     } else {
    //         alert('Please select a .pptx file');
    //     }
    // };

    // const extractTextFromSlide = (slideJson) => {
    //     const texts = [];
    //     const shapes = slideJson['p:sld']['p:cSld'][0]['p:spTree'][0]['p:sp'];

    //     shapes.forEach((shape) => {
    //         if (shape['p:txBody']) {
    //             const paragraphs = shape['p:txBody'][0]['a:p'];
    //             paragraphs.forEach((paragraph) => {
    //                 const textsInParagraph = paragraph['a:r'];
    //                 if (textsInParagraph) {
    //                     textsInParagraph.forEach((textRun) => {
    //                         texts.push(textRun['a:t'][0]);
    //                     });
    //                 }
    //             });
    //         }
    //     });

    //     return texts.join(' ');
    // };




    return <div >
        <WebRTCDiagnosticTool />
        {/* <h1>Select PPT and Convert to PDF</h1> */}
        {/* <input type="file" accept=".ppt,.pptx" onChange={handleFileChange} /> */}
        {/* <button onClick={convertToPdf}>Convert to PDF</button> */}


        <hr />

        <div>
            {/* <h1>Extract Transcript from PPTX</h1> */}
            {/* <input type="file" accept=".pptx" onChange={handleFileChange2} /> */}
            {/* <textarea value={transcript} readOnly rows="20" cols="80" /> */}
        </div>
    </div>;
};

export default PptToPdf;