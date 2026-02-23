import React from 'react'

const MCNLogo = () => {
    return (
        <div className="logo">
            <div className="">
                <span className="myCareerNext cursor-pointer" onClick={() => {
                    window.location = window.location.origin;
                }}>
                    <span className="my-text text-primary">my</span>
                    <span className="career-text text-warning">CareerNext</span>
                </span>
            </div>
        </div>
    )
}

export default MCNLogo