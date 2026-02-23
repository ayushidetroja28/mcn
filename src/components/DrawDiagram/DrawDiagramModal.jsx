import React, { useEffect, useRef } from 'react';
import { Modal } from "react-bootstrap";

const DrawDiagramModal = (props) => {
    const iframeRef = useRef(null);

    useEffect(() => {
        const receiveMessage = (event) => {
            if (event.origin !== 'https://embed.diagrams.net') {
                return;
            }
            const iframe = document.getElementById('embed-diagram');
            if (event.data === '{"event":"init"}') {
                iframe.contentWindow.postMessage(JSON.stringify({
                    config: {
                        libraries: false,
                        toolbar: ['zoomIn', 'zoomOut', 'print', 'download', 'export', 'image'],
                        menubar: false,
                        sidebar: false
                    },
                    action: 'load',
                    autosave: 1,
                    xml: props.xmlData,
                    exit: 0,
                    saveAndExit: 0,
                    modified: '1'
                }), '*');
            } else if (event.data === 'ready') {
                iframe.contentWindow.postMessage(JSON.stringify({
                    action: 'load',
                    autosave: 1,
                    xml: '<mxfile><diagram name="Page-1">7Vtbc6...</diagram></mxfile>'
                }), '*');
            } else if (event.data.startsWith('{"event":"save",')) {
                let data = JSON.parse(event.data);
                props.handleSubmit(data.xml);
            } else if (event.data === 'export') {
                iframe.contentWindow.postMessage(JSON.stringify({
                    action: 'export',
                    format: 'png',
                    scale: 1
                }), '*');
            } else if (event.data.startsWith('{"event":"exit",')) {
                // exitFullScreen("exit");
                props.setModal(false);
            }
        };
        window.addEventListener('message', receiveMessage);
        return () => {
            window.removeEventListener('message', receiveMessage);
        };
    }, [props.xmlData]);

    return (
        <Modal {...props} className="interview-modal-" centered size="xl">
            <Modal.Header>
                <Modal.Title id="contained-modal-title-vcenter">
                    Diagram
                </Modal.Title>
            </Modal.Header>

            <div>
                <div className="iframe-container-modal" ref={iframeRef}>
                    <div className="project-code-online-wrapper position-relative h-100 w-100">
                        <div className="project-code-online-iframe-container2 h-100 w-100">
                            {props?.xmlData && (
                                <iframe
                                    id={`embed-diagram`}
                                    title="Diagrams.net"
                                    src={"https://embed.diagrams.net/?embed=1&proto=json"}
                                    frameBorder="0"
                                    className="project-code-online-iframe2"
                                // allowFullScreen
                                ></iframe>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    )
}

export default DrawDiagramModal