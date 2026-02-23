import { Route, Routes } from "react-router-dom";
import Training from "./Training";
import './index.scss';

const SelectTrainingRoute = () => {
  return (
    <>
      <Routes>
        <Route exact path="/" element={<Training />} />
      </Routes>
    </>
  );
};

export default SelectTrainingRoute;
