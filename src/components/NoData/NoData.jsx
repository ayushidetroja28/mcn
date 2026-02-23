import React from 'react'
import { NoFeedback } from '../../assets'
import { useNavigate } from 'react-router-dom'
import ButtonComponent from '../Button';

const NoData = ({ message, btn_name, navigate_url }) => {

    const navigate = useNavigate();
    return (
        <div className="d-flex flex-column justify-content-center align-items-center">
            <img alt="" src={NoFeedback} height={230} />
            <h6 className="my-4 no-feedback-text">{message}</h6>

            {btn_name && <ButtonComponent
                className="ask-feedback"
                name={btn_name}
                onClick={() => navigate(navigate_url)}
            />}
        </div>
    )
}

export default NoData