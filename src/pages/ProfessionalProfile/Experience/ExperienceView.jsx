import React from "react";
import company from "../../../assets/images/icons/company.png";
import date from "../../../assets/images/icons/date.png";
import name from "../../../assets/images/icons/name.png";
import {
  CardContent,
  IconContent,
  PageHeader
} from "../../../components";

const ExperienceView = ({ data }) => {
  return (
    <>
      <PageHeader title="Experience - View" />
      {data?.map((c, i) => {
        return (
          <>
            <CardContent
              key={i}
              title={`Company Details - ${c.company_name}`}
            >
              <div className="d-flex justify-content-start py-3">
                <IconContent
                  title="Company"
                  name={c.company_name}
                  imgUrl={company}
                  bgColor="#76cedc"
                />
                <IconContent
                  title="Designation"
                  name={c.designation}
                  imgUrl={name}
                  bgColor="#76cedc"
                />
              </div>
              <hr />
              <div className="d-flex justify-content-start py-3">
                <IconContent
                  title="Joining Date"
                  name="Mar 2019"
                  imgUrl={date}
                  bgColor="#e55756"
                />
                <IconContent
                  title="End Date"
                  name={c.end_date ? c.end_date : "Currently working here"}
                  imgUrl={date}
                  bgColor="#e55756"
                />
              </div>
            </CardContent>
          </>
        );
      })}
    </>
  );
};

export default ExperienceView;
