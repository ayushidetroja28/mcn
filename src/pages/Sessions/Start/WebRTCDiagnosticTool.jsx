import React, { useState, useEffect } from 'react';

const WebRTCDiagnosticTool = () => {
    const [logs, setLogs] = useState([]);
    const [allChecksPass, setAllChecksPass] = useState(false);

    const addLog = (message, isError = false) => {
        setLogs(prevLogs => [...prevLogs, { message, isError, timestamp: new Date().toISOString() }]);
    };

    const runDiagnostics = async () => {
        let allPassed = true;

        // Check OS
        addLog(`Operating System: ${navigator.platform}`);

        // Check Browser
        addLog(`Browser: ${navigator.userAgent}`);

        // Check WebRTC support
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            addLog("WebRTC is supported");
        } else {
            addLog("WebRTC is not supported", true);
            allPassed = false;
        }

        // Check camera and microphone access
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            addLog("Camera and microphone access granted");
            stream.getTracks().forEach(track => track.stop());
        } catch (error) {
            addLog(`Camera and/or microphone access denied: ${error.message}`, true);
            allPassed = false;
        }

        // Check for required APIs
        const requiredApis = ['RTCPeerConnection', 'RTCSessionDescription', 'RTCIceCandidate'];
        requiredApis.forEach(api => {
            if (window[api]) {
                addLog(`${api} is supported`);
            } else {
                addLog(`${api} is not supported`, true);
                allPassed = false;
            }
        });

        // Check for obstacle plugins
        const plugins = Array.from(navigator.plugins).map(plugin => plugin.name);
        addLog(`Installed plugins: ${plugins.join(', ') || 'None'}`);

        // Check network connectivity
        try {
            const response = await fetch('https://www.google.com', { mode: 'no-cors' });
            addLog("Network connectivity: OK");
        } catch (error) {
            addLog("Network connectivity: Failed", true);
            allPassed = false;
        }

        // Check WebRTC protocols
        const pc = new RTCPeerConnection();
        pc.createDataChannel("");
        pc.createOffer()
            .then(offer => pc.setLocalDescription(offer))
            .then(() => {
                const protocols = new Set();
                pc.getTransceivers().forEach(transceiver => {
                    const encodings = transceiver.sender.getParameters().encodings;
                    if (encodings && encodings.length > 0) {
                        encodings.forEach(encoding => {
                            protocols.add(encoding.codecPayloadType);
                        });
                    }
                });
                addLog(`Supported WebRTC protocols: ${Array.from(protocols).join(', ')}`);
                pc.close();
            })
            .catch(error => {
                addLog(`Failed to check WebRTC protocols: ${error.message}`, true);
                allPassed = false;
            });

        // Check hardware capabilities
        if (navigator.hardwareConcurrency) {
            addLog(`CPU cores: ${navigator.hardwareConcurrency}`);
        } else {
            addLog("Unable to determine CPU core count", true);
        }

        if (navigator.deviceMemory) {
            addLog(`Device memory: ${navigator.deviceMemory} GB`);
        } else {
            addLog("Unable to determine device memory", true);
        }

        setAllChecksPass(allPassed);
    };

    useEffect(() => {
        runDiagnostics();
    }, []);

    return (
        <div>
            <h1>WebRTC Diagnostic Tool</h1>
            <div style={{ marginBottom: '20px' }}>
                <strong>Overall Status: </strong>
                {allChecksPass ? (
                    <span style={{ color: 'green' }}>All checks passed</span>
                ) : (
                    <span style={{ color: 'red' }}>Some checks failed</span>
                )}
            </div>
            <h2>Diagnostic Logs:</h2>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {logs.map((log, index) => (
                    <li key={index} style={{ color: log.isError ? 'red' : 'black', marginBottom: '5px' }}>
                        [{log.timestamp}] {log.message}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default WebRTCDiagnosticTool;