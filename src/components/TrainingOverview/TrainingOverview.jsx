import "./TrainingOverview.css";

export default function TrainingOverview({ getSingleTrainingData }) {
  return (
    <div className="training-overview-container">
      <h1 className="text-2b training-overview-description">
        {getSingleTrainingData?.training_description || "-"}
      </h1>
    </div>
  );
}
