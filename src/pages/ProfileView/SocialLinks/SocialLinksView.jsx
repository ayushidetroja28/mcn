import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertComponent,
  ButtonComponent,
  CardContent,
  PageHeader
} from "../../../components";
import { socialList, socialListModal } from "../../../constants";

const SocialLinksView = ({ externalLinks }) => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const goToEdit = () => {
    navigate("/profileview/sociallinks/edit");
  };

  // console.log("-----externalLinks-----", externalLinks);
  useEffect(() => {
    const newArr = [];
    const socialData = [...socialList, ...socialListModal];

    // Comparing data with API response and preparing new array
    externalLinks &&
      externalLinks?.filter(function (o1) {
        return socialData?.some(function (o2) {
          if (o1.type === o2.name) {
            newArr.push({
              id: o1.id,
              link: o1.link,
              name: o1.type,
              user_id: o1.user_id,
              type: o1.type,
              imgUrl: o2.imgUrl,
            });
          }
        });
      });
    setData(newArr);
  }, [externalLinks]);

  return (
    <>
      <PageHeader title="Social Links" id={`profile_social_header`} />
      <CardContent title="Social Links URL" id={`profile_social_details`}>
        <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
          id={`profile_social_edit_btn`}
        />

        {data.length > 0 ? (
          data.map((d, i) => {
            return (
              <div className="social-links-div" key={i}>
                <img src={d.imgUrl} id={`profile_social_image_${i}`} />
                <Link to={d.link} target="_blank" id={`profile_social_link_${i}`}>
                  {d.link}
                </Link>
              </div>
            );
          })
        ) : (
          <AlertComponent variant="danger" id={`profile_social_no_data`}>No data found</AlertComponent>
        )}
      </CardContent>
    </>
  );
};

export default SocialLinksView;
