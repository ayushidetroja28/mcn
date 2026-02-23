import React, { useRef, useState } from 'react';

const FileUpload = ({ onFileUpload }) => {
    const fileInputRef = useRef(null);
    const [fileName, setFileName] = useState('No file selected');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileName(file.name);
            onFileUpload(file);
        }
    };

    return (
        <div className="p-3 bg-white border-top d-flex align-items-center justify-content-between">
            <button
                className="btn btn-secondary"
                onClick={() => fileInputRef.current.click()}
            >
                Choose File
            </button>
            <span className="text-muted">{fileName}</span>
            <input
                type="file"
                accept=".pdf,.doc,.docx,.rtf"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
        </div>
    );
};

export default FileUpload;
