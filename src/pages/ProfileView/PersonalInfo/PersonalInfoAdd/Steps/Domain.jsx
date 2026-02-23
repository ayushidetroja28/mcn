import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { RadioToggle } from "../../../../../components";
import SkillToggle from "../../../../../components/From/SkillToggle";
import { domainAPI, setSubDomainData, subDomainAPI } from "../../../../../services/slices/authSlice";
import * as Icon from "react-feather";
import DomainInfoModal from "./DomainInfoModal";
import axios from "axios";
import { techSkill } from "../../../../../utils/utils";

const Domain = (props) => {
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
        values.domain && dispatch(subDomainAPI(values.domain));
        if (values.domain) {
            techSkill(props.setSkillTree, props.setLoad, props.load, axios, values.domain, props.setSubSkill);
        }
    }, [values.domain])

    const { domainData, subDomainData } = useSelector((state) => state.auth);
    console.log("-----subDomainData-------", subDomainData);

    useEffect(() => {
        if (domainData?.length > 0) {
            let a = []
            domainData?.map((item) => item?.target_domain === 1 && a.push({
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
            setFieldValue("subdomain", []);
            setSubDomainList([]);
        }
    }, [subDomainData])

    return (
        <div>
            {modal && <DomainInfoModal modal={modal} setModal={setModal} current_domain={false} />}

            <Row>
                <label className="domain-label-heading" id="profile_choose_domain_label">Choose Domain</label>
                <div className="d-flex flex-column"><Icon.Info color='#1f6bd9' className="ficon mb-auto me-1 cursor-pointer" size={20} onClick={() => setModal(true)} />
                    <div style={{ fontSize: "12px" }} className="step-sub-header " id="profile_step_subheader">Tell us about your target domain? This is the field you wish to transition into or specialize in. Your target domain helps us create a roadmap tailored to your career goals.</div>
                </div>
                <RadioToggle
                    data={domainList}
                    name="domain"
                    value={values.domain}
                    isError={isError("domain")}
                />
            </Row>

            <Row className="mt-5 mb-5">
                <label id="profile_choose_subdomain_label" className="domain-label-heading">Choose Subdomain</label>
                {subDomainData !== null && <SkillToggle
                    data={subDomainList}
                    name="subdomain"
                    value={values.subdomain}
                    isError={isError("subdomain")}
                />}
            </Row>
        </div>
    )
}

export default Domain