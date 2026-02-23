import React from "react";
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
import { navPaths } from "../../../constants/paths";

const PersonalInfoView = ({ data }) => {
  const navigate = useNavigate();
  const goToEdit = () => {
    navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_EDIT);
  };

  return (

    <>
      <PageHeader title="Personal Info" />
      <CardContent title="Basic Information">
        <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
        />
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Title"
            name={data?.title}
            imgUrl={title}
            bgColor="#75cddb"
          />
          <IconContent
            title="First Name"
            name={data?.first_name}
            imgUrl={iconname}
            bgColor="#75cddb"
          />
          <IconContent
            title="Last Name"
            name={data?.last_name}
            imgUrl={iconname}
            bgColor="#75cddb"
          />
          <IconContent
            title="Gender"
            name={data?.sex}
            imgUrl={gender}
            icon={<BsGenderTrans />}
            bgColor="#76cedc"
          />
        </div>
        <hr />
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Email"
            name={data?.email}
            imgUrl={iconemail}
            bgColor="#e45756"
          />
          <IconContent
            title="Phone"
            name={data?.mobile}
            imgUrl={iconphone}
            bgColor="#e45756"
          />
        </div>
        <hr />
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Role"
            name={data?.role}
            imgUrl={title}
            bgColor="#75cddb"
          />
          <IconContent
            title="Tenant ID"
            name={data?.tenant_id}
            imgUrl={iconname}
            bgColor="#75cddb"
          />
        </div>
      </CardContent>
    </>

  );
};

export default PersonalInfoView;
