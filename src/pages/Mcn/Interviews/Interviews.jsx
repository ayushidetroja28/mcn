import React from "react";
import { PageHeader, StatusCard } from "../../../components";

const Interviews = () => {
  return (
    <>
      <PageHeader title="Interviews" />
      <StatusCard
        title="Adobe Photoshop"
        subText="Interviewed by - Product Designer"
        rating={4.0}
        status="Completed"
      />
      <StatusCard
        title="User Experience Design"
        subText="Interviewed by - UX Designer"
        rating={3.0}
        status="Completed"
      />
      <StatusCard
        title="Adobe Photoshop"
        subText="Interviewed by - "
        rating={0}
        status="Pending"
      />
      <StatusCard
        title="Adobe Photoshop Advance"
        subText="Interviewed by - "
        rating={0}
        status="Pending"
      />
    </>
  );
};

export default Interviews;
