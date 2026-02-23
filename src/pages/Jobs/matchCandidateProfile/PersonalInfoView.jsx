import React, { useEffect, useState } from "react";
import { BsGenderTrans } from "react-icons/bs";
import { TbWorldWww } from "react-icons/tb";
import {
  ButtonComponent,
  CardContent,
  IconContent,
  PageHeader
} from "../../../components";

import { useNavigate } from "react-router-dom";
import { Domain } from "../../../assets";
import iconemail from "../../../assets/images/icons/email.png";
import gender from "../../../assets/images/icons/gender.png";
import iconlocation from "../../../assets/images/icons/location.png";
import iconname from "../../../assets/images/icons/name-2@2x.png";
import iconphone from "../../../assets/images/icons/phone.png";
import title from "../../../assets/images/icons/title.png";
import jobchange from "../../../assets/images/icons/jobchange.png";
import { domainAPI, subDomainAPI } from "../../../services/slices/authSlice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

const PersonalInfoView = ({ data }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const goToEdit = () => {
    navigate("/profileview/personalInfo/edit");
  };

  useEffect(() => {
    dispatch(domainAPI());
    data?.domain && dispatch(subDomainAPI(data?.domain));
  }, [data])

  const { domainData, subDomainData } = useSelector((state) => state.auth);

  const [domain, setDomain] = useState("")
  const [subDomain, setSubDomain] = useState([])
  useEffect(() => {
    if (domainData?.length > 0) {
      domainData?.map((item) => {
        if (item?.id === data?.domain) {
          setDomain(item?.name)
        }
      })
    }
  }, [domainData])
  useEffect(() => {
    if (subDomainData?.length > 0) {
      let a = [];
      subDomainData?.map((item) => {
        data?.subdomain?.map((i2) => {
          if (item?.id === i2) {
            a.push(item?.subdomain)
          }
        })
      })
      setSubDomain(a);
    }
  }, [subDomainData])

  return (

    <div>
      <CardContent title="Basic Information" id="personal_info_basic_info">
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          {data?.title && <IconContent
            title="Title"
            name={data?.title}
            imgUrl={title}
            bgColor="#75cddb"
            id="personal_info_title"
          />}
          <IconContent
            title="First Name"
            name={data?.first_name}
            imgUrl={iconname}
            bgColor="#75cddb"
            id="personal_info_first_name"
          />
          <IconContent
            title="Last Name"
            name={data?.last_name}
            imgUrl={iconname}
            bgColor="#75cddb"
            id="personal_info_last_name"
          />
          {data?.sex && <IconContent
            title="Gender"
            name={data?.sex}
            imgUrl={gender}
            icon={<BsGenderTrans />}
            bgColor="#76cedc"
            id="personal_info_gender"
          />}
        </div>
        <hr />
        {(subDomain?.length !== 0 && domain) && <>
          <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
            {domain && <IconContent
              title="Target Domain"
              name={domain}
              imgUrl={Domain}
              icon={<TbWorldWww />}
              bgColor="#f3b36c"
              id="personal_info_domain"
            />}
            {subDomain?.length !== 0 && <IconContent
              title="Target Subdomain"
              name={subDomain?.map((item, i) => (item + (i !== subDomain?.length - 1 ? ", " : "")))}
              icon={<TbWorldWww />}
              imgUrl={Domain}
              bgColor="#f3b36c"
              id="personal_info_subdomain"
            />}
          </div>
          <hr />
        </>}
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Email"
            name={data?.email}
            imgUrl={iconemail}
            bgColor="#e45756"
            id="personal_info_email"
          />
          {data?.mobile && <IconContent
            title="Phone"
            name={data?.mobile}
            imgUrl={iconphone}
            bgColor="#e45756"
            id="personal_info_phone"
          />}
        </div>

      </CardContent>
    </div>

  );
};

export default PersonalInfoView;
