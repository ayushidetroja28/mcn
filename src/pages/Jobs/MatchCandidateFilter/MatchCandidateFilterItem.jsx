import React from 'react'

const MatchCandidateFilterItem = ({ item, index, onClick, onChecked }) => {
    return (
        <div className="d-flex gap-3 mt-2" id={`${item?.key}-${index}`}>
            <input type="checkbox" style={{ zIndex: "1" }} onChange={(e) => onChecked(e.target.checked)} />
            <div className="d-flex" onClick={onClick}>
                <h1 className={`text-3 start-training-list-item-text`}>
                    {item?.key}
                </h1>
            </div>
        </div>
    )
}

export default MatchCandidateFilterItem