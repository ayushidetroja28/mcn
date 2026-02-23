import React from "react";
import { PageHeader, StatusCard } from "../../../components";

const Trainings = () => {
  return (
    <>
      <PageHeader title="Trainings" />
      <StatusCard
        title="Ultimate Photoshop Training: From Beginner to Pro"
        subText="Training by - myCareerNext"
        rating={0}
        status="Pending"
      />
      <StatusCard
        title="Photoshop CC 2020 MasterClass"
        subText="Training by - myCareerNext"
        rating={3.0}
        status="Completed"
      />
      <StatusCard
        title="Adobe Photoshop CC - Essentials Training Course"
        subText="Training by - myCareerNext"
        rating={4.3}
        status="Completed"
      />
      <StatusCard
        title="Ultimate illustrator Training: From Beginner to Pro"
        subText="Training by - myCareerNext"
        rating={0}
        status="Pending"
      />
    </>
  );
};

export default Trainings;
