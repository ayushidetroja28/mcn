import React from 'react';
import { Input } from 'reactstrap';

const SkillFillup = ({ stepArray, setStepArray }) => {


    const setScore = (e, index) => {
        let a = [...stepArray];
        a[index].score = Number(e);
        setStepArray(a);
    }

    return (
        <div>

            <h4 className='fw-bold'>SkillFillup</h4>
            {/* <hr /> */}

            {stepArray?.map((item, index) => (
                <>
                    <hr />
                    <div key={item?.skill} className='feedback-slider'>
                        <div className='heading ms-1 mt-3'>
                            {item?.skill}
                        </div>
                        <div style={{ width: 300 }} className='position-relative mt-1'>
                            <Input type="number" placeholder="Add Score" onChange={(e) => setScore(e.target.value, index)} />
                        </div>
                    </div>
                </>
            ))}


        </div>
    )
}

export default SkillFillup