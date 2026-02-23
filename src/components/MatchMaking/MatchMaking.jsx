import { useState } from "react";
import "./MatchMaking.css";
import { useEffect } from "react";

export default function MatchMaking(props) {
  const [response, setResponse] = useState(
    props.response ? props.response : []
  );
  const [singleResponse, setSingleResponse] = useState([]);
  const [counter, setCounter] = useState(response.length);
  const [side, setSide] = useState("");

  useEffect(() => {
    if (response.length) {
      props.onSubmit(response);
    }
  }, [response]);

  useEffect(() => {
    setCounter(response.length);
  }, [response]);

  const handleClick = (currentSide, index) => {
    setSide(currentSide);

    response.forEach((res, index1) => {
      if (currentSide === "left") {
        if (res[0] === index) {
          setResponse((p) => {
            let tmp = [...p];
            let left = tmp.slice(0, index1);
            let right = tmp.slice(index1 + 1);
            return [...left, ...right];
          });
        }
        return;
      } else {
        if (res[1] === index) {
          setResponse((p) => {
            let tmp = [...p];
            let left = tmp.slice(0, index1);
            let right = tmp.slice(index1 + 1);
            return [...left, ...right];
          });
        }
        return;
      }
    });

    if (side !== currentSide) {
      setSingleResponse((p) => {
        if (p.length === 0) {
          let tmp = [...p];
          if (currentSide === "left") {
            tmp.unshift(index);
          } else {
            tmp.push(index);
          }
          return tmp;
        }
        if (p.length === 1) {
          let tmp = [...p];
          if (currentSide === "left") {
            tmp.unshift(index);
          } else {
            tmp.push(index);
          }
          setResponse((p) => {
            let tmp2 = [...p];
            tmp2.push(tmp);
            return tmp2;
          });
          setSide("");
          return [];
        }
      });
    } else {
      setSingleResponse((p) => {
        let tmp = [...p];
        tmp[0] = index;
        return tmp;
      });
    }
  };

  const getColorLeft = (index) => {
    let str = "";
    response.forEach((res, index1) => {
      if (res[0] === index) {
        str = `match-container-${res[0]}`;
      }
    });
    return str;
  };

  const getColorRight = (index) => {
    let str = "";
    response.forEach((res, index1) => {
      if (res[1] === index) {
        str = `match-container-${res[0]}`;
      }
    });
    return str;
  };

  return (
    <div className="match-making-container">
      <div className="match-making-left-container">
        {props.options.optionA.map((option, index) => {
          return (
            <div
              id={`left_${index}`}
              className={`match-making-left-item match-making-item text-1 ${getColorLeft(
                index
              )} ${singleResponse.includes(index) && side === "left"
                  ? "match-making-item-selected"
                  : ""
                }`}
              key={index}
              onClick={
                props.disabled ? () => { } : () => handleClick("left", index)
              }
            >
              {option}
            </div>
          );
        })}
      </div>
      <div className="match-making-right-container">
        {props.options.optionB.map((option, index) => {
          return (
            <div
              id={`right_${index}`}
              className={`match-making-right-item match-making-item text-1 ${getColorRight(
                index
              )} ${singleResponse.includes(index) && side === "right"
                  ? "match-making-item-selected"
                  : ""
                }`}
              key={index}
              onClick={
                props.disabled ? () => { } : () => handleClick("right", index)
              }
            >
              {option}
            </div>
          );
        })}
      </div>
    </div>
  );
}
