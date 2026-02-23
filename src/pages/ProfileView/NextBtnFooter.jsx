import React from 'react'
import {
    ButtonComponent
} from "../../components";
import * as Icon from "react-feather";

const NextBtnFooter = ({ clickOnNext, disabled }) => {
    return (
        <div className="profile-bottom">
            <div className="fixed-bottom">
                <div className="py-3 px-5">
                    <hr className="w-100 my-4" />
                    <div className="d-flex justify-content-between send-request-btn">
                        <ButtonComponent
                            id={`skill_next_btn`}
                            disabled={disabled}
                            onClick={clickOnNext}
                            type="submit"
                            className={`rounded-1 px-3 py-2 enable`}
                            name={"NEXT"}
                            iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NextBtnFooter