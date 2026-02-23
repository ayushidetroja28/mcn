import React, { useRef, useState, useEffect } from 'react';
import { ButtonComponent } from '../../components';
import { QRCodeCanvas } from 'qrcode.react';
import ReactDOM from 'react-dom/client';

const CertificateEditor = ({ setModal, name, trainingName }) => {
    const canvasRef = useRef(null);
    const [certificateLoaded, setCertificateLoaded] = useState(false);
    const [share, setShare] = useState(false);

    useEffect(() => {
        // Display the initial certificate image on the canvas when the component mounts
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const img = new Image();
        img.src = '/Participation.png'; // Replace with your image path

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            ctx.font = 'bold 56px Arial';
            ctx.fillStyle = '#1f6bd9';
            ctx.textAlign = 'center';
            ctx.fillText(name || 'MCN USER', canvas.width / 2, canvas.height * 0.53);

            // Add the course name
            ctx.font = 'bold 36px Arial';
            ctx.fillStyle = '#000000';
            ctx.fillText(trainingName || 'Fundamentals of AI and ML', canvas.width * 3 / 4.5, canvas.height * 0.605);

            // Generate QR code as a data URL using QRCodeCanvas
            const tempDiv = document.createElement('div');
            document.body.appendChild(tempDiv);

            const root = ReactDOM.createRoot(tempDiv); // Use ReactDOM.createRoot
            root.render(
                <QRCodeCanvas
                    value={JSON.stringify({ name: name || 'MCN USER', trainingName: trainingName || 'AI and ML' })}
                    size={128}
                    level="H"
                />
            );

            setTimeout(() => {
                const qrCodeElement = tempDiv.querySelector('canvas');
                if (qrCodeElement) {
                    const qrCodeImg = new Image();
                    qrCodeImg.src = qrCodeElement.toDataURL();
                    qrCodeImg.onload = () => {
                        const margin = 20; // Add some margin from the edge
                        ctx.drawImage(qrCodeImg, margin + 170, canvas.height - qrCodeImg.height - margin - 160);
                        document.body.removeChild(tempDiv);
                        setCertificateLoaded(true);
                    };
                } else {
                    console.error('QR Code generation failed.');
                    document.body.removeChild(tempDiv);
                }
            }, 100);
        };

        img.onerror = () => {
            console.error('Failed to load certificate image. Check the image path.');
        };
    }, []);



    const handleDownload = () => {
        const canvas = canvasRef.current;
        const link = document.createElement('a');
        link.download = `${trainingName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        setModal(false);
    };

    const clickONShare = () => {
        if (share) {
            window.open('https://www.linkedin.com')
        } else {
            setShare(true);
        }
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <canvas
                ref={canvasRef}
                style={{ border: '1px solid #ccc', marginBottom: '20px', width: '100%', maxWidth: '800px' }}
            ></canvas>
            <br />
            {share && <span>
                I’m excited to share that I’ve completed my training and earned this certificate!🎉 Thank you for the opportunity and learning experience.
                #Certificate #Training #Achievement#myCareerNext
            </span>}
            <br />

            <div className="mt-4 d-flex justify-content-between">
                <ButtonComponent
                    className="confirm-btn ms-2"
                    name="Download Certificate"
                    onClick={handleDownload}
                />
                <ButtonComponent
                    className="confirm-btn ms-2"
                    name={share ? 'SHARE ON LINKEDIN' : "SHARE"}
                    onClick={clickONShare}
                />
            </div>
        </div>
    );
};

export default CertificateEditor;
