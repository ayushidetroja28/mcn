import React, { useState, useEffect } from 'react';
import ChatHeader from './ChatHeader';
import ChatContainer from './ChatContainer';
import InputContainer from './InputContainer';
import FileUpload from './FileUpload';
import DebugPanel from './DebugPanel';
import { getResumeResponseAPI } from '../../../services/slices/authSlice';
import { useDispatch } from 'react-redux';
import { Loader } from '../../../components';
import { apiAgent } from '../../../axiosCommon';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const API_ENDPOINT = `${process.env.REACT_APP_AGENT_API}/agent_calling`;
const S3_UPLOAD_ENDPOINT = 'https://ti2l5wc1eb.execute-api.us-west-2.amazonaws.com/Dev001/presigned-url';


const ProfileChatBot = () => {
    const [messages, setMessages] = useState([]);
    const [currentSessionId, setCurrentSessionId] = useState(`session-${Date.now()}`);
    const [currentFileUrl, setCurrentFileUrl] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [debugLogs, setDebugLogs] = useState([]);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { candidateProfileData } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        sendMessageFirstTime(`Hi ${localStorage.getItem('user_name')}, user_id: ${localStorage.getItem('user_id')}. Let's start filling your profile.`)
    }, [])

    const logWithTimestamp = (message, data = null, isError = false) => {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ${message}${data ? ': ' + JSON.stringify(data, null, 2) : ''}`;
        setDebugLogs((prevLogs) => [...prevLogs, { logMessage, isError }]);
        console[isError ? 'error' : 'log'](logMessage);
    };

    const sendMessage = async (text) => {
        if (!text.trim() || isProcessing) return;

        setIsProcessing(true);
        setMessages((prev) => [...prev, { sender: 'user', text }]);
        try {
            logWithTimestamp('Sending message:', { text, fileUrl: currentFileUrl });

            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: text, sessionId: currentSessionId, fileUrl: currentFileUrl }),
            });

            const data = await response.json();
            let agentResponse = '';
            let close_chat = false;

            if (typeof data.body === 'string') {
                const parsedBody = JSON.parse(data.body);
                agentResponse = parsedBody.completion || parsedBody.text;
                close_chat = parsedBody.close_chat;


            } else if (data.body) {
                agentResponse = data.body.completion || data.body.text;
                close_chat = data.body.close_chat;

            }
            if (close_chat === true) {
                setTimeout(() => {
                    navigate("/profileview/personalInfo/after");
                }, 1000);

            }
            if (!agentResponse) throw new Error('No valid response from agent');
            setMessages((prev) => [...prev, { sender: 'agent', text: agentResponse }]);
        } catch (error) {
            logWithTimestamp('Error:', error, true);
            setMessages((prev) => [...prev, { sender: 'system', text: `Error: ${error.message}` }]);
        } finally {
            setIsProcessing(false);
        }
    };
    const sendMessageFirstTime = async (text) => {
        if (!text.trim() || isProcessing) return;

        setIsProcessing(true);
        setMessages((prev) => [...prev, { sender: 'user', text }]);
        try {
            logWithTimestamp('Sending message:', { text, fileUrl: currentFileUrl });

            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: text, access_token: localStorage.getItem("token"), sessionId: currentSessionId, fileUrl: currentFileUrl }),
            });

            const data = await response.json();
            let agentResponse = '';

            if (typeof data.body === 'string') {
                const parsedBody = JSON.parse(data.body);
                agentResponse = parsedBody.completion || parsedBody.text;
            } else if (data.body) {
                agentResponse = data.body.completion || data.body.text;
            }

            if (!agentResponse) throw new Error('No valid response from agent');
            setMessages((prev) => [...prev, { sender: 'agent', text: agentResponse }]);
        } catch (error) {
            logWithTimestamp('Error:', error, true);
            // setMessages((prev) => [...prev, { sender: 'system', text: `Error: ${error.message}` }]);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleFileUpload = async (file) => {
        try {
            setIsProcessing(true);
            dispatch(getResumeResponseAPI({ fileName: file.name, fileType: file.type })).then(async (res) => {
                if (res?.data?.statusCode === 200) {
                    let body = JSON.parse(res?.data?.body);
                    const uploadUrl = body.uploadUrl;
                    const fileUrl = body.fileUrl;

                    logWithTimestamp('Uploading file:', { fileName: file.name });
                    console.log("----uploadUrl----", uploadUrl);
                    console.log("----fileUrl----", fileUrl);

                    await fetch(uploadUrl, {
                        method: 'PUT',
                        headers: { 'Content-Type': file.type },
                        body: file,
                    });

                    logWithTimestamp('File uploaded successfully');
                    setCurrentFileUrl(fileUrl);
                    if (fileUrl) {
                        processFile(fileUrl);
                    }
                    setMessages((prev) => [...prev, { sender: 'system', text: `File uploaded: ${file.name}` }]);
                } else {
                    setIsProcessing(false);
                }
            });


        } catch (error) {
            logWithTimestamp('File upload error:', error, true);
            setMessages((prev) => [...prev, { sender: 'system', text: `Error uploading file: ${error.message}` }]);
        }
    };

    async function processFile(fileUrl) {
        try {
            logWithTimestamp('Processing file via message:', fileUrl);
            const message = `I have received the uploaded CV at ${fileUrl}. Please review and extract the relevant information.`;

            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    prompt: message,
                    sessionId: currentSessionId,
                    fileUrl: fileUrl
                })
            });

            logWithTimestamp('File URL sent to agent via message');
            setMessages((prev) => [...prev, { sender: 'system', text: `Document sent to agent for processing` }]);

            const data = await response.json();
            logWithTimestamp('Agent response:', data);
            let agentResponse = '';

            if (typeof data.body === 'string') {
                const parsedBody = JSON.parse(data.body);
                agentResponse = parsedBody.completion || parsedBody.text;
            } else if (data.body) {
                agentResponse = data.body.completion || data.body.text;
            }
            setIsProcessing(false);
            if (!agentResponse) throw new Error('No valid response from agent');
            setMessages((prev) => [...prev, { sender: 'system', text: agentResponse }]);

        } catch (error) {
            logWithTimestamp('Error:', error, true);
            setMessages((prev) => [...prev, { sender: 'system', text: 'Error: ' + error.message }]);
        }
    }

    return (
        <div className="container mt-5 d-flex justify-content-center">
            {isProcessing && <Loader />}
            <div className="card w-100">
                {/* <ChatHeader title="Profile Builder" /> */}
                <ChatContainer messages={messages} />
                <InputContainer onSendMessage={sendMessage} isProcessing={isProcessing} />
                <FileUpload onFileUpload={handleFileUpload} />
                {/* <DebugPanel logs={debugLogs} /> */}
            </div>
        </div>
    );
};


export default ProfileChatBot