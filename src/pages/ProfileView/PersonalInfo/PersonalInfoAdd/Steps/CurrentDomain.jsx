import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { RadioToggle } from "../../../../../components";
import SkillToggle from "../../../../../components/From/SkillToggle";
import { domainAPI, setSubDomainData, subDomainAPI } from "../../../../../services/slices/authSlice";
import DomainInfoModal from "./DomainInfoModal";


const CurrentDomain = (props) => {
    const { values, isError, setFieldValue } = props;
    const dispatch = useDispatch();
    const [domainList, setDomainList] = useState([]);
    const [subDomainList, setSubDomainList] = useState([]);
    const [modal, setModal] = useState(false);
    useEffect(() => {
        dispatch(domainAPI());
        dispatch(setSubDomainData());
    }, [])

    useEffect(() => {
        values.current_domain && dispatch(subDomainAPI(values.current_domain));
    }, [values.current_domain])

    const { domainData, subDomainData } = useSelector((state) => state.auth);

    useEffect(() => {
        if (domainData?.length > 0) {
            let a = []
            domainData?.map((item) => item?.current_domain === 1 && a.push({
                label: item?.name,
                value: item?.id,
            }))
            setDomainList(a);
        }
    }, [domainData])

    useEffect(() => {
        if (subDomainData?.length > 0) {
            let a = []
            subDomainData?.map((item) => a.push({
                label: item?.subdomain,
                value: String(item?.id),
            }))
            setSubDomainList(a);
        } else if (subDomainData?.length === 0) {
            setFieldValue("current_subdomain", []);
            setSubDomainList([]);
        }
    }, [subDomainData])

    return (
        <div>
            {modal && <DomainInfoModal modal={modal} setModal={setModal} current_domain={true} />}
            <Row>
                <label className="domain-label-heading" id="profile_choose_domain_label">Choose Domain</label>
                <div className="d-flex flex-column"><Icon.Info color='#1f6bd9' className="ficon mb-auto me-1 cursor-pointer" size={20} onClick={() => setModal(true)} />
                    <div style={{ fontSize: "12px" }} className="step-sub-header " id="profile_step_subheader">Tell us about your current domain. This is the area you are currently working in or have significant experience with. Your current domain helps us understand your starting point for the journey ahead.</div>
                </div>
                <RadioToggle
                    data={domainList}
                    name="current_domain"
                    value={values.current_domain}
                    isError={isError("current_domain")}
                />
            </Row>

            <Row className="mt-5 mb-5">
                <label id="profile_choose_subdomain_label" className="domain-label-heading">Choose Subdomain</label>
                <SkillToggle
                    data={subDomainList}
                    name="current_subdomain"
                    value={values.current_subdomain}
                    isError={isError("current_subdomain")}
                />
            </Row>
        </div>
    )
}

export default CurrentDomain