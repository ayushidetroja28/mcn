import React, { useRef, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';


export default function TestEditor() {
  const [value, setValue] = useState('');
  const quillRef = useRef(null); // Ref to access the Quill instance

  const getPlainText = () => {
    console.log("---------------plain text");

    if (quillRef.current) {
      const quill = quillRef.current.getEditor();
      const plainText = quill.getText(); // Get plain text without HTML
      console.log(plainText); // Use this value as needed
      return plainText;
    }
    return '';
  };

  return <div>
    <div style={{ height: 'calc(100vh - 60px)', padding: "50px" }}>
      <ReactQuill ref={quillRef} theme="snow" value={value} onChange={setValue} modules={modules}
        formats={formats} style={{ height: '100%' }} />

    </div>
    <button onClick={getPlainText}>Get Plain Text</button> {/* Example button */}
  </div>

}


// Toolbar configuration
const modules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }], // Heading levels
    [{ font: [] }], // Font family
    [{ size: ['small', 'normal', 'large', 'huge'] }], // Font sizes
    ['bold', 'italic', 'underline', 'strike'], // Text formatting
    [{ align: ['', 'center', 'right', 'justify'] }], // Text alignment
    [{ list: 'ordered' }, { list: 'bullet' }], // Lists
    ['link', 'image'], // Link and image
    ['blockquote', 'code-block'], // Blockquote and code block
    [{ color: [] }, { background: [] }], // Font color and background color
    ['clean'], // Remove formatting
  ],
};

// Allowed formats
const formats = [
  'header',
  'font',
  'size',
  'bold', 'italic', 'underline', 'strike',
  'align',
  'list', 'bullet',
  'link', 'image',
  'blockquote', 'code-block',
  'color', 'background',

];