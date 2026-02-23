import React, { useEffect, useRef, useState } from 'react';
import { CardContent } from '../../../components';
import { firstCap } from '../../../utils/utils';
import "./index.scss";

import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Card } from 'react-bootstrap';

const TechSkillBox = ({ availableSkills, setSelectedTechSkills, selectedTechSkills, setFieldValue }) => {
    // console.log("------selectedTechSkills---------", selectedTechSkills);

    const [searchTerm, setSearchTerm] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const suggestionsRef = useRef(null);

    const filteredSkills = availableSkills.filter(
        (s) =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !selectedTechSkills.find((sel) => sel.name === s.name)
    );

    const handleAddSkill = (skillObj) => {
        if (!selectedTechSkills.find((s) => s.name === skillObj.name)) {
            setSelectedTechSkills([...selectedTechSkills, skillObj]);
            setFieldValue && setFieldValue("skill", [...selectedTechSkills, skillObj])
        }
        setSearchTerm('');
        setHighlightedIndex(-1);
    };

    const handleRemoveSkill = (skillObj) => {
        setSelectedTechSkills(selectedTechSkills.filter((s) => s.name !== skillObj.name));
        setFieldValue && setFieldValue("skill", selectedTechSkills.filter((s) => s.name !== skillObj.name))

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
                    level: 1
                };
                handleAddSkill(customSkill);
            }
        } else if (e.key === 'Enter' && searchTerm.trim() && !selectedTechSkills.find((s) => s.name.toLowerCase() === searchTerm.toLowerCase())) {
            const customSkill = {
                id: '000',
                name: firstCap(searchTerm.trim()),
                level: 1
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
                {<Card.Header>Select skills (Multiple selection)
                </Card.Header>}

                <Card.Body>

                    <div>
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
                                                key={s.id}
                                                className={`suggestion-item ${index === highlightedIndex ? 'highlighted' : ''}`}
                                                onClick={() => handleAddSkill(s)}
                                            >
                                                {s.name}
                                            </div>
                                        ))}
                                        {/* {searchTerm &&
                                    !filteredSkills.find(s => s.name.toLowerCase() === searchTerm.toLowerCase()) && (
                                        <div
                                            className={`suggestion-item ${highlightedIndex === filteredSkills.length ? 'highlighted' : ''}`}
                                            onClick={() =>
                                                handleAddSkill({
                                                    id: '000',
                                                    name: firstCap(searchTerm.trim()),
                                                    level: 1
                                                })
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
                            {selectedTechSkills?.map((s) => (
                                <div key={s.id + s.name} className="skill-tag">
                                    {s.name}
                                    <span className="skill-remove" onClick={() => handleRemoveSkill(s)}>
                                        ×
                                    </span>
                                </div>
                            ))}
                        </div>

                        <p className='mt-2'>{selectedTechSkills?.length || 0} skills added</p>

                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}

export default TechSkillBox