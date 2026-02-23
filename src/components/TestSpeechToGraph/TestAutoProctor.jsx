import React, { useEffect, useState } from "react";
import CryptoJS from "crypto-js";
import "./Proctoring.scss";

const CLIENT_ID = "N8g4FFrh"; // INSERT YOUR ID HERE!!!!
const CLIENT_SECRET = "V0UNDmWGYhnr6Hq"; // INSERT YOUR SECRET HERE!!!!

// Method: GET
// Endpoint: https://www.autoproctor.co/api/v2/test-attempts/7ctlz/?tenantClientId=N8g4FFrh&hashedTestAttemptId=sD+HYQLU/3B4IaSseqwIbPXIEJcbCS223v977zSnzM8=
// Headers:
// {
//   "Content-Type": "application/json",
//   "Authorization": "AP TjhnNEZGcmg6VjBVTkRtV0dZaG5yNkhx"
// }

// Method: GET
// Endpoint: https://www.autoproctor.co/api/v2/test-attempts/62v97/?tenantClientId=N8g4FFrh&hashedTestAttemptId=M0v144cm4cCRjdRWP9Mzxdwgss7E3pGGZUVeNbP1OBM=
// Headers:
// {
//   "Content-Type": "application/json",
//   "Authorization": "AP TjhnNEZGcmg6VjBVTkRtV0dZaG5yNkhx"
// }


const getTestAttemptId = () => Math.random().toString(36).slice(2, 7);

const getHashTestAttemptId = (testAttemptId) => {
    if (CLIENT_SECRET === null) {
        return null;
    } else {
        const secretWordArray = CryptoJS.enc.Utf8.parse(CLIENT_SECRET);
        const messageWordArray = CryptoJS.enc.Utf8.parse(testAttemptId);
        const hash = CryptoJS.HmacSHA256(messageWordArray, secretWordArray);
        return CryptoJS.enc.Base64.stringify(hash);
    }
};

const getCredentials = () => {
    const testAttemptId = getTestAttemptId();
    const hashedTestAttemptId = getHashTestAttemptId(testAttemptId);
    return {
        clientId: CLIENT_ID,
        testAttemptId,
        hashedTestAttemptId,
    };
};

const getReportOptions = () => ({
    groupReportsIntoTabs: true,
    userDetails: {
        name: "First Last",
        email: "user@gmail.com",
    },
});

const TestAutoProctor = () => {
    const [apInstance, setApInstance] = useState(null);
    const [status, setStatus] = useState("Not Started");

    useEffect(() => {
        const initProctoring = async () => {
            const credentials = getCredentials();
            const instance = new window.AutoProctor(credentials);
            await instance.setup({
                trackingOptions: {
                    audio: true,
                    numHumans: true,
                    tabSwitch: true,
                    photosAtRandom: false,
                    detectMultipleScreens: true,
                    forceFullScreen: false,
                    auxiliaryDevice: false,
                    recordSession: false,
                },
                showHowToVideo: false,
                // testContainerId: "test-container",
                // auxDeviceTestContainerId: "test-container",
            });

            setApInstance(instance);
        };

        initProctoring();

        const handleStart = () => {
            setStatus("Proctoring...");
        };

        const handleStop = async () => {
            if (apInstance) {
                apInstance.showReport(getReportOptions());
                setStatus("Proctoring Stopped");
            }
        };

        window.addEventListener("apMonitoringStarted", handleStart);
        window.addEventListener("apMonitoringStopped", handleStop);

        return () => {
            window.removeEventListener("apMonitoringStarted", handleStart);
            window.removeEventListener("apMonitoringStopped", handleStop);
        };
    }, []);

    const handleStartProctoring = () => {
        if (apInstance) {
            apInstance.start();
        }
    };

    const handleStopProctoring = () => {
        if (apInstance) {
            apInstance.stop();
            // apInstance.showReport(getReportOptions());
            setStatus("Proctoring Stopped");
        }
    };

    return (
        <div className="container" id="ap-proctoring-container">
            <div className="ctas">
                <button id="btn-start" onClick={handleStartProctoring} disabled={status === "Proctoring..."}>
                    Start
                </button>
                <button id="btn-stop" onClick={handleStopProctoring} disabled={status !== "Proctoring..."}>
                    Stop
                </button>
            </div>

            <div className="flex">
                <div id="ap-test-proctoring-status">{status}</div>
                <div id="proctor-feedback"></div>
            </div>

            <div className="proctor-container mx-auto mt-8 max-w-5xl" id="ap-report__overview"></div>
            <div className="proctor-container mx-auto mt-8 max-w-5xl" id="ap-report-tab-container"></div>
        </div>
    );
};

export default TestAutoProctor;
