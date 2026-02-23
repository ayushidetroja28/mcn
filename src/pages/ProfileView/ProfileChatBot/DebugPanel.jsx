import React from 'react';

const DebugPanel = ({ logs }) => (
    <div className="p-3 bg-light border-top">
        <h6 className="text-secondary">Debug Logs</h6>
        <div className="small">
            {logs.map((log, index) => (
                <div
                    key={index}
                    className={log.isError ? 'text-danger' : 'text-muted'}
                >
                    {log.logMessage}
                </div>
            ))}
        </div>
    </div>
);

export default DebugPanel;
