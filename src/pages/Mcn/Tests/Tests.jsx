import React from "react";
import { PageHeader, StatusCard } from "../../../components";

const Tests = () => {
  return (
    <>
      <PageHeader title="Tests" />
      <StatusCard
        title="Ultimate Photoshop Training: From Beginner to Pro"
        rating={4.0}
        status="Completed"
      />
      <StatusCard
        title="Photoshop CC 2020 MasterClass"
        rating={0}
        status="Pending"
      />
      <StatusCard
        title="Adobe Photoshop CC - Essentials Training Course"
        rating={0}
        status="Pending"
      />
      <StatusCard
        title="Ultimate illustrator Training: From Beginner to Pro"
        rating={0}
        status="Pending"
      />
    </>
  );
};

export default Tests;
