import React, { useEffect, useRef, useState } from 'react';
import { CardContent } from '../../../components';
import { firstCap } from '../../../utils/utils';
import "./index.scss";

import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Card } from 'react-bootstrap';

const SoftSkillBox = ({ availableSkills, setSelectedSoftSkills, selectedSoftSkills, setFieldValue }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const suggestionsRef = useRef(null);

    const filteredSkills = availableSkills.filter(
        (s) =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !selectedSoftSkills.find((sel) => sel.name === s.name)
    );

    const handleAddSkill = (skillObj) => {
        if (!selectedSoftSkills.find((s) => s.name === skillObj.name)) {
            setSelectedSoftSkills([...selectedSoftSkills, skillObj]);
            setFieldValue("softskills", [...selectedSoftSkills, skillObj])
        }
        setSearchTerm('');
        setHighlightedIndex(-1);
    };

    const handleRemoveSkill = (skillObj) => {
        setSelectedSoftSkills(selectedSoftSkills.filter((s) => s.name !== skillObj.name));
        setFieldValue("softskills", selectedSoftSkills.filter((s) => s.name !== skillObj.name))

    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setHighlightedIndex(-1);
    };

    const handleKeyDown = (e) => {
        const totalOptions = filteredSkills.length + (searchTerm && !filteredSkills.find(s => s.name.toLowerCase() === searchTerm.toLowerCase()) ? 1 : 0);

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
                const customSkill = {
                    id: '000',
                    name: firstCap(searchTerm.trim()),
                };
                handleAddSkill(customSkill);
            }
        } else if (e.key === 'Enter' && searchTerm.trim() && !selectedSoftSkills.find((s) => s.name.toLowerCase() === searchTerm.toLowerCase())) {
            const customSkill = {
                id: '000',
                name: firstCap(searchTerm.trim()),
            };
            handleAddSkill(customSkill);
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
        <div className='new-skills h-100'>
            <Card className="card-content-main h-100" style={{ marginTop: "0px" }}>
                {<Card.Header>Select Soft Skills (Multiple Selection)
                </Card.Header>}

                <Card.Body>

                    <div title="Soft Skills" id="profile_tech_skill_subheader">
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
                                                {s.name}
                                            </div>
                                        ))}
                                        {/* {searchTerm &&
                                    !filteredSkills.find(s => s.toLowerCase() === searchTerm.toLowerCase()) && (
                                        <div
                                            className={`suggestion-item ${highlightedIndex === filteredSkills.length ? 'highlighted' : ''}`}
                                            onClick={() =>
                                                handleAddSkill(firstCap(searchTerm.trim()))
                                            }
                                        >
                                            + Add "{searchTerm}" as a new skill
                                        </div>
                                    )} */}
                                    </div>
                                )}
                            </div>
                        </>
                        <div className="skills-container">
                            {selectedSoftSkills?.map((s) => (
                                <div key={s.id + s.name} className="skill-tag">
                                    {s.name}
                                    <span className="skill-remove" onClick={() => handleRemoveSkill(s)}>
                                        ×
                                    </span>
                                </div>
                            ))}
                        </div>

                        <p className='mt-2'>{selectedSoftSkills?.length || 0} soft skills added</p>

                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}

export default SoftSkillBox