import React, { useEffect, useRef, useState } from 'react';
import { CardContent } from '../../../components';
import { firstCap } from '../../../utils/utils';
import "./softSkills.styles.scss";

import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const SoftSkillBox = ({ availableSkills, setSelectedSoftSkills, selectedSoftSkills }) => {

    const [searchTerm, setSearchTerm] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const suggestionsRef = useRef(null);


    const filteredSkills = availableSkills.filter(
        (s) =>
            s.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !selectedSoftSkills.find((sel) => sel === s)
    );

    const handleAddSkill = (skillObj) => {
        if (!selectedSoftSkills.find((s) => s === skillObj)) {
            setSelectedSoftSkills([...selectedSoftSkills, skillObj]);
        }
        setSearchTerm('');
        setHighlightedIndex(-1);
    };

    const handleRemoveSkill = (skillObj) => {
        setSelectedSoftSkills(selectedSoftSkills.filter((s) => s !== skillObj));
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setHighlightedIndex(-1);
    };

    const handleKeyDown = (e) => {
        const totalOptions = filteredSkills.length + (searchTerm && !filteredSkills.find(s => s.toLowerCase() === searchTerm.toLowerCase()) ? 1 : 0);

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightedIndex((prev) =>
                prev < totalOptions - 1 ? prev + 1 : 0
            );
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex((prev) =>
                prev > 0 ? prev - 1 : totalOptions - 1
            );
        } else if (e.key === 'Enter' && highlightedIndex >= 0) {
            e.preventDefault();
            if (highlightedIndex < filteredSkills.length) {
                handleAddSkill(filteredSkills[highlightedIndex]);
            } else {
                handleAddSkill(firstCap(searchTerm.trim()));
            }
        } else if (e.key === 'Enter' && searchTerm.trim() && !selectedSoftSkills.find((s) => s.toLowerCase() === searchTerm.toLowerCase())) {
            handleAddSkill(firstCap(searchTerm.trim()));
        }
    };

    useEffect(() => {
        if (highlightedIndex >= 0 && suggestionsRef.current) {
            const highlightedElement = suggestionsRef.current.children[highlightedIndex];
            if (highlightedElement) {
                highlightedElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            }
        }
    }, [highlightedIndex]);

    return (
        <div className='new-skills'>
            <CardContent title="Soft Skills" id="profile_tech_skill_subheader">
                <>
                    <div className="search-container">

                        <div className="input-with-icon">
                            <FontAwesomeIcon icon={faSearch} size="16" className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search skills..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                onKeyDown={handleKeyDown}
                                className="search-input"
                            />
                        </div>
                        {/* suggestions dropdown stays the same */}

                        {searchTerm && (
                            <div className="suggestions" ref={suggestionsRef}>
                                {filteredSkills.map((s, index) => (
                                    <div
                                        key={index}
                                        className={`suggestion-item ${index === highlightedIndex ? 'highlighted' : ''}`}
                                        onClick={() => handleAddSkill(s)}
                                    >
                                        {s}
                                    </div>
                                ))}
                                {searchTerm &&
                                    !filteredSkills.find(s => s.toLowerCase() === searchTerm.toLowerCase()) && (
                                        <div
                                            className={`suggestion-item ${highlightedIndex === filteredSkills.length ? 'highlighted' : ''}`}
                                            onClick={() =>
                                                handleAddSkill(firstCap(searchTerm.trim()))
                                            }
                                        >
                                            + Add "{searchTerm}" as a new skill
                                        </div>
                                    )}
                            </div>
                        )}
                    </div>
                </>
                <div className="skills-container">
                    {selectedSoftSkills?.map((s) => (
                        <div key={s} className="skill-tag">
                            {s}
                            <span className="skill-remove" onClick={() => handleRemoveSkill(s)}>
                                ×
                            </span>
                        </div>
                    ))}
                </div>

                <p className='mt-2'>{selectedSoftSkills?.length || 0} soft skills added</p>

            </CardContent>
        </div>
    )
}

export default SoftSkillBox