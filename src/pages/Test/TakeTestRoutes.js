import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import TakeTestLayout from "../../components/TakeTestLayout/TakeTestLayout";
import ReviewTest from "./ReviewTest/ReviewTest";
import TakeTest from "./TakeTest/TakeTest";
import TestInit from "./TestInit/TestInit";

function TakeTestRoutes() {
  const [navOpen1, setNavOpen1] = useState(true);
  const [navOpen2, setNavOpen2] = useState(true);
  const [navOpen3, setNavOpen3] = useState(true);
  const [navOpen4, setNavOpen4] = useState(true);
  const [navOpen5, setNavOpen5] = useState(true);
  const [navOpen6, setNavOpen6] = useState(true);
  const [navOpen7, setNavOpen7] = useState(true);
  const [navOpen8, setNavOpen8] = useState(true);
  const [navOpen9, setNavOpen9] = useState(true);
  const [navOpen10, setNavOpen10] = useState(true);
  const [linkClicked, setLinkClicked] = useState(true);
  const [status, setStatus] = useState("Not Started");

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "Are you sure you want to leave?";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <Routes>
      <Route
        element={
          <TakeTestLayout
            navOpen1={navOpen1}
            navOpen2={navOpen2}
            navOpen3={navOpen3}
            navOpen4={navOpen4}
            navOpen5={navOpen5}
            navOpen6={navOpen6}
            navOpen7={navOpen7}
            navOpen8={navOpen8}
            navOpen9={navOpen9}
            navOpen10={navOpen10}
            linkClicked={linkClicked}
            setNavOpen1={(data) => setNavOpen1(data)}
            setNavOpen2={(data) => setNavOpen2(data)}
            setNavOpen3={(data) => setNavOpen3(data)}
            setNavOpen4={(data) => setNavOpen4(data)}
            setNavOpen5={(data) => setNavOpen5(data)}
            setNavOpen6={(data) => setNavOpen6(data)}
            setNavOpen7={(data) => setNavOpen7(data)}
            setNavOpen8={(data) => setNavOpen8(data)}
            setNavOpen9={(data) => setNavOpen9(data)}
            setNavOpen10={(data) => setNavOpen10(data)}
            setLinkClicked={(data) => setLinkClicked(data)}
            setStatus={setStatus}
          />
        }
      >
        <Route
          path="/:id"
          element={status === "Not Started" ? <><TestInit /></> :
            <TakeTest
              navOpen1={navOpen1}
              navOpen2={navOpen2}
              navOpen3={navOpen3}
              navOpen4={navOpen4}
              navOpen5={navOpen5}
              navOpen6={navOpen6}
              navOpen7={navOpen7}
              navOpen8={navOpen8}
              navOpen9={navOpen9}
              navOpen10={navOpen10}
              setNavOpen1={(data) => setNavOpen1(data)}
              setNavOpen2={(data) => setNavOpen2(data)}
              setNavOpen3={(data) => setNavOpen3(data)}
              setNavOpen4={(data) => setNavOpen4(data)}
              setNavOpen5={(data) => setNavOpen5(data)}
              setNavOpen6={(data) => setNavOpen6(data)}
              setNavOpen7={(data) => setNavOpen7(data)}
              setNavOpen8={(data) => setNavOpen8(data)}
              setNavOpen9={(data) => setNavOpen9(data)}
              setNavOpen10={(data) => setNavOpen10(data)}
              linkClicked={linkClicked}
            />
          }
        />
        <Route
          path="/:id/:instanceId"
          element={status === "Not Started" ? <><TestInit /></> :
            <TakeTest
              navOpen1={navOpen1}
              navOpen2={navOpen2}
              navOpen3={navOpen3}
              navOpen4={navOpen4}
              navOpen5={navOpen5}
              navOpen6={navOpen6}
              navOpen7={navOpen7}
              navOpen8={navOpen8}
              navOpen9={navOpen9}
              navOpen10={navOpen10}
              setNavOpen1={(data) => setNavOpen1(data)}
              setNavOpen2={(data) => setNavOpen2(data)}
              setNavOpen3={(data) => setNavOpen3(data)}
              setNavOpen4={(data) => setNavOpen4(data)}
              setNavOpen5={(data) => setNavOpen5(data)}
              setNavOpen6={(data) => setNavOpen6(data)}
              setNavOpen7={(data) => setNavOpen7(data)}
              setNavOpen8={(data) => setNavOpen8(data)}
              setNavOpen9={(data) => setNavOpen9(data)}
              setNavOpen10={(data) => setNavOpen10(data)}
              linkClicked={linkClicked}
            />
          }
        />
        <Route
          path="/test/review"
          element={
            <ReviewTest
              navOpen1={navOpen1}
              navOpen2={navOpen2}
              navOpen3={navOpen3}
              navOpen4={navOpen4}
              navOpen5={navOpen5}
              navOpen6={navOpen6}
              navOpen7={navOpen7}
              navOpen8={navOpen8}
              navOpen9={navOpen9}
              linkClicked={linkClicked}
            />
          }
        />
        <Route
          path="/test/review/:id/:instanceId"
          element={
            <ReviewTest
              navOpen1={navOpen1}
              navOpen2={navOpen2}
              navOpen3={navOpen3}
              navOpen4={navOpen4}
              navOpen5={navOpen5}
              navOpen6={navOpen6}
              navOpen7={navOpen7}
              navOpen8={navOpen8}
              navOpen9={navOpen9}
              linkClicked={linkClicked}
            />
          }
        />
        <Route
          path="/test/review/:id"
          element={
            <ReviewTest
              navOpen1={navOpen1}
              navOpen2={navOpen2}
              navOpen3={navOpen3}
              navOpen4={navOpen4}
              navOpen5={navOpen5}
              navOpen6={navOpen6}
              navOpen7={navOpen7}
              navOpen8={navOpen8}
              navOpen9={navOpen9}
              linkClicked={linkClicked}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default TakeTestRoutes;
