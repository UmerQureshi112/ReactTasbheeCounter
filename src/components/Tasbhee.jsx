import { useState } from "react";
import { RiArrowDropUpLine } from "react-icons/ri";
import Droode from "./Droode";

const Tasbhee = () => {
  const [count, setCount] = useState(0);
  const [firstSelect, setFirstSelect] = useState(false);
  const [droode, setDroode] = useState("درود");
  const [countDroode, setCountDroode] = useState("Droode");

  function increments() {
    setCount(count + 1);
  }

  function decrements() {
    if (count <= 0) {
      setCount(0);
      setDroode("درود");
      setCountDroode("Droode");
    } else {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
    setDroode("درود");
    setCountDroode("Droode");
  }

  function select() {
    setFirstSelect(!firstSelect);
  }

  function submit(value) {
    setDroode(value);
    setFirstSelect(false);
  }

  function EngCount(value) {
    setCountDroode(value);
  }

  function hiddenPannel() {
    if (firstSelect == true) {
      setFirstSelect(false);
    }
  }

  return (
    <div className="main" onClick={hiddenPannel}>
      <div className="tasbeeh-card">
        <div className="top">
          <div className="icon">☪</div>
          <h1>Digital Tasbeeh</h1>
          <p>Remember Allah, always.</p>
        </div>

        <div className="target">
          <span>Today's Target</span>
          <h3>100</h3>
        </div>

        <div className="counter">
          <div className="count">{count}</div>
          <p>{countDroode}</p>
        </div>

        <div className="controls">
          <button className="minus-btn" onClick={decrements}>
            -
          </button>
          <button className="count-btn" onClick={increments}>
            +
          </button>
        </div>

        <button className="reset-btn" onClick={reset}>
          ↻ Reset Counter
        </button>

        <div className="bottom">
          <span>0 / 100</span>
          <span>0% Completed</span>
        </div>

        <div className="progress">
          <div className="progress-fill"></div>
        </div>

        <div className="lasting">
          <div className="footer">
            <div className="selection">
              <div className="flex">
                <div className="action" onClick={select}>
                  {droode}
                  <RiArrowDropUpLine size={22} />
                </div>
              </div>
              {firstSelect && <Droode call={submit} counting={EngCount} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasbhee;
