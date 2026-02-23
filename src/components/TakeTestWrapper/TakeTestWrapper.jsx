import ReactPlayer from "react-player";
import AnswerBlockTest from "../AnswerBlockTest/AnswerBlockTest";
import FillBlanksInput from "../FillBlanksInput/FillBlanksInput";
// import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import ImageInput from "../ImageInput/ImageInput";
// import NumberAnswer from "../NumberAnswer/NumberAnswer";
import { Editor } from "@monaco-editor/react";
import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { setCodeLanguage } from "../../services/slices/testSlice";
import ArrangeSequence from "../ArrangeSequence/ArrangeSequence";
import DrawDiagram from "../DrawDiagram/DrawDiagram";
import LongAnswerTextArea from "../LongAnswerTextArea/LongAnswerTextArea";
import MatchMaking from "../MatchMaking/MatchMaking";
import QuestionTimer from "../QuestionTimer/QuestionTimer";
import VideoRecorderComponent from "../VideoRecorder/VideoRecorder";
import VoiceRecorder from "../VoiceRecorder/VoiceRecorder";
import "./TakeTestWrapper.scss";
import { Row } from "reactstrap";

export default function TakeTestWrapper(props) {
  const { questionTime, next_array, codeLanguage } = useSelector(
    (state) => state.test
  );
  let dispatch = useDispatch();

  const getQuestionType = (questionType) => {
    if (questionType === "Single Choice") {
      return "Single choice question";
    }
    if (questionType === "Coding") {
      return "Programming";
    }
    if (questionType === "Scenario") {
      return "Scenario Based question";
    }
    if (questionType === "Multiple Choice") {
      return "Multiple choice question";
    }
    if (questionType === "Fill in the Blanks") {
      return "Fill in the blanks";
    }
    if (questionType === "Image Labeling") {
      return "Image labeling question";
    }
    if (questionType === "True/False") {
      return "True false";
    }
    if (questionType === "Long Answer") {
      return "Long Answer";
    }
    if (questionType === "Problem Solving") {
      return "Problem solving question";
    }
    if (questionType === "Audio") {
      return "Audio Question";
    }
    if (questionType === "Video") {
      return "Video Question";
    }
    if (questionType === "Audio Recording") {
      return "Audio Answer";
    }
    if (questionType === "Video Recording") {
      return "Video Answer";
    }
    if (questionType === "Arrangement") {
      return "Arrange in Sequence";
    }
    if (questionType === "Matching") {
      return "Match Making Question";
    }
    if (questionType === "Diagram") {
      return "Diagram";
    }
  };

  const getOptionsTemplate = (
    optionsString,
    response,
    onClick,
    onChange,
    onAudioEnd,
    handleLogoInput
  ) => {
    let jsx;
    let options = JSON.parse(optionsString);
    if (
      props.activeQuestion.question_type === "Single Choice" ||
      props.activeQuestion.question_type === "Multiple Choice"
    ) {
      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option]);
      }
      jsx = optionArr.map((option, index) => (
        <AnswerBlockTest
          option={option}
          selected={response?.includes(index)}
          index={index}
          key={index}
          onClick={next_array[props.question] ? () => { } : onClick}
        />
      ));
    }
    if (props.activeQuestion.question_type === "Coding") {
      jsx = (
        <div>
          <div className="coding-based-question-select-container">
            <h1 className="text-1 coding-based-question-select-label" id='select_language'>
              Select Language:{" "}
            </h1>
            <select
              id='selected_value'
              defaultValue={codeLanguage}
              className="coding-based-question-select"
              onChange={(e) =>
                next_array[props.question]
                  ? () => { }
                  : dispatch(setCodeLanguage(e.target.value))
              }
            >
              <option id="abap" value="abap">abap</option>
              <option id="aes" value="aes">aes</option>
              <option id="apex" value="apex">apex</option>
              <option id="azcli" value="azcli">azcli</option>
              <option id="bat" value="bat">bat</option>
              <option id="bicep" value="bicep">bicep</option>
              <option id="c" value="c">c</option>
              <option id="cameligo" value="cameligo">cameligo</option>
              <option id="clike" value="clike">clike</option>
              <option id="clojure" value="clojure">clojure</option>
              <option id="coffeescript" value="coffeescript">coffeescript</option>
              <option id="cpp" value="cpp">cpp</option>
              <option id="csharp" value="csharp">csharp</option>
              <option id="csp" value="csp">csp</option>
              <option id="css" value="css">css</option>
              <option id="dart" value="dart">dart</option>
              <option id="dockerfile" value="dockerfile">dockerfile</option>
              <option id="ecl" value="ecl">ecl</option>
              <option id="elixir" value="elixir">elixir</option>
              <option id="erlang" value="erlang">erlang</option>
              <option id="flow9" value="flow9">flow9</option>
              <option id="freemarker2" value="freemarker2">freemarker2</option>
              <option id="fsharp" value="fsharp">fsharp</option>
              <option id="go" value="go">go</option>
              <option id="graphql" value="graphql">graphql</option>
              <option id="handlebars" value="handlebars">handlebars</option>
              <option id="hcl" value="hcl">hcl</option>
              <option id="html" value="html">html</option>
              <option id="ini" value="ini">ini</option>
              <option id="java" value="java">java</option>
              <option id="javascript" value="javascript">javascript</option>
              <option id="json" value="json">json</option>
              <option id="jsx" value="jsx">jsx</option>
              <option id="julia" value="julia">julia</option>
              <option id="kotlin" value="kotlin">kotlin</option>
              <option id="less" value="less">less</option>
              <option id="lex" value="lex">lex</option>
              <option id="lexon" value="lexon">lexon</option>
              <option id="liquid" value="liquid">liquid</option>
              <option id="livescript" value="livescript">livescript</option>
              <option id="lua" value="lua">lua</option>
              <option id="m3" value="m3">m3</option>
              <option id="markdown" value="markdown">markdown</option>
              <option id="mips" value="mips">mips</option>
              <option id="msdax" value="msdax">msdax</option>
              <option id="mysql" value="mysql">mysql</option>
              <option id="nginx" value="nginx">nginx</option>
              <option id="objective-c" value="objective-c">objective-c</option>
              <option id="pascal" value="pascal">pascal</option>
              <option id="pascaligo" value="pascaligo">pascaligo</option>
              <option id="perl" value="perl">perl</option>
              <option id="pgsql" value="pgsql">pgsql</option>
              <option id="php" value="php">php</option>
              <option id="pla" value="pla">pla</option>
              <option id="plaintext" value="plaintext">plaintext</option>
              <option id="postiats" value="postiats">postiats</option>
              <option id="powerquery" value="powerquery">powerquery</option>
              <option id="powershell" value="powershell">powershell</option>
              <option id="proto" value="proto">proto</option>
              <option id="pug" value="pug">pug</option>
              <option id="python" value="python">python</option>
              <option id="qsharp" value="qsharp">qsharp</option>
              <option id="r" value="r">r</option>
              <option id="razor" value="razor">razor</option>
              <option id="redis" value="redis">redis</option>
              <option id="redshift" value="redshift">redshift</option>
              <option id="restructuredtext" value="restructuredtext">restructuredtext</option>
              <option id="ruby" value="ruby">ruby</option>
              <option id="rust" value="rust">rust</option>
              <option id="sb" value="sb">sb</option>
              <option id="scala" value="scala">scala</option>
              <option id="scheme" value="scheme">scheme</option>
              <option id="scss" value="scss">scss</option>
              <option id="shell" value="shell">shell</option>
              <option id="sol" value="sol">sol</option>
              <option id="sparql" value="sparql">sparql</option>
              <option id="sql" value="sql">sql</option>
              <option id="st" value="st">st</option>
              <option id="stylus" value="stylus">stylus</option>
              <option id="swift" value="swift">swift</option>
              <option id="systemverilog" value="systemverilog">systemverilog</option>
              <option id="tcl" value="tcl">tcl</option>
              <option id="toml" value="toml">toml</option>
              <option id="tsx" value="tsx">tsx</option>
              <option id="twig" value="twig">twig</option>
              <option id="typescript" value="typescript">typescript</option>
              <option id="vb" value="vb">vb</option>
              <option id="vbscript" value="vbscript">vbscript</option>
              <option id="verilog" value="verilog">verilog</option>
              <option id="vue" value="vue">vue</option>
              <option id="xml" value="xml">xml</option>
              <option id="yaml" value="yaml">yaml</option>
            </select>
          </div>
          <div className="take-test-wrappper-code-editor-container">
            <Editor
              id='code_editor'
              height="350px"
              language={codeLanguage}
              theme="vs-dark"
              value={response ? response : ""}
              onChange={
                next_array[props.question] ? () => { } : (evn) => onChange(evn)
              }
              options={{
                inlineSuggest: true,
                fontSize: "16px",
                formatOnType: true,
                autoClosingBrackets: true,
                minimap: { enabled: false },
              }}
            />
          </div>
        </div>
      );
    }
    if (props.activeQuestion.question_type === "Scenario") {
      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option]);
      }
      jsx = (
        <div className="scenario-based-question-container">
          <h1 className="header-1" id='read_article'>
            Read the article carefully and answer the question
          </h1>
          <Form.Check
            className="text-medium-bold"
            type={"checkbox"}
            id={`default-checkbox`}
            label={`Mark for review`}
            style={{ flex: "1" }}
            checked={
              props.activeQuestion.flagged
                ? props.activeQuestion.flagged
                : false
            }
            onChange={(e) => props.handleFlag(e.target.checked)}
          />
          <div className="scenario-text-container">
            <span className="header-3" id='Scenario'>Scenario:-</span>
            <p className="text-1a" id='Scenario_value'>
              {JSON.parse(props.activeQuestion.attachment)}
            </p>
          </div>
          <div className="scenario-text-container">
            <span className="header-3" id='Question'>Question:-</span>
            <p className="text-1a" id='Question_value'>{props.activeQuestion.question}</p>
          </div>
          <div className="scenario-question-container">
            <h1 className="header-1 take-test-question" id='active_question'>
              {props.activeQuestion[`Q${props.question + 1}`]}
            </h1>
          </div>
          <div className="scenario-answer-block-container">
            {optionArr.map((option, index) => (
              <AnswerBlockTest
                option={option}
                selected={response?.includes(index)}
                index={index}
                key={index}
                onClick={next_array[props.question] ? () => { } : onClick}
              />
            ))}
          </div>
        </div>
      );
    }
    if (props.activeQuestion.question_type === "Fill in the Blanks") {
      let tmp = Array(JSON.parse(props.activeQuestion.options).count).fill("");
      jsx = tmp.map((input, index) => {
        return (
          <FillBlanksInput
            key={index}
            questionType={props.activeQuestion.question_type}
            response={
              props.activeQuestion.response
                ? props.activeQuestion.response[index]
                : ""
            }
            onChange={
              next_array[props.question]
                ? () => { }
                : (data) => props.handleFillInput(index, data)
            }
          />
        );
      });
    }
    if (props.activeQuestion.question_type === "True/False") {
      let optionArr = ["True", "False"];
      jsx = optionArr.map((option, index) => (
        <AnswerBlockTest
          option={option}
          selected={response?.includes(index)}
          index={index}
          key={index}
          onClick={next_array[props.question] ? () => { } : onClick}
        />
      ));
    }
    if (props.activeQuestion.question_type === "Image Labeling") {
      let options = JSON.parse(props.activeQuestion.attachment);

      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option].content);
      }
      jsx = (
        <div className="image-labelling-question-container">
          {optionArr.map((option, index) => (
            <div className="image-labelling-item-wrapper" key={index}>
              <ImageInput
                response={response?.[index] || ""}
                image={option}
                handleLogoInput={
                  next_array[props.question] ? () => { } : handleLogoInput
                }
                index={index}
              />
            </div>
          ))}
        </div>
      );
    }
    if (props.activeQuestion.question_type === "Long Answer") {
      jsx = (
        <LongAnswerTextArea
          value={response ? response : ""}
          onChange={
            next_array[props.question] ? () => { } : (value) => onChange(value)
          }
          timeUpPointer={next_array[props.question]}
        />
      );
    }
    if (props.activeQuestion.question_type === "Problem Solving") {
      jsx = (
        <div className="problem-solving-container">
          <img
            id='problem_question_content'
            className="problem-solving-question-image"
            src={JSON.parse(props.activeQuestion.attachment)[0].content}
            alt=""
          />
          <textarea
            id='problem_question_textarea'
            value={response ? response : ""}
            placeholder="Write answer here"
            type="text"
            className="problem-solving-input text-1"
            onChange={
              next_array[props.question]
                ? () => { }
                : (e) => onChange(e.target.value)
            }
          ></textarea>
        </div>
      );
    }
    if (props.activeQuestion.question_type === "Audio") {
      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option]);
      }
      jsx = (
        <div className="test-wrapper-audio-question-container">
          <audio
            id='audio'
            controls
            src={JSON.parse(props.activeQuestion.attachment)[0].content}
          ></audio>
          <div className="test-wrapper-audio-question-options-container">
            {optionArr.map((option, index) => (
              <AnswerBlockTest
                option={option}
                selected={response?.includes(index)}
                index={index}
                key={index}
                onClick={next_array[props.question] ? () => { } : onClick}
              />
            ))}
          </div>
        </div>
      );
    }
    if (props.activeQuestion.question_type === "Video") {
      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option]);
      }
      jsx = (
        <div className="test-wrapper-video-question-container">
          <ReactPlayer id='react_player' url={props.activeQuestion.attachment.replaceAll(`\"`, "")} controls />
          <div className="test-wrapper-audio-question-options-container">
            {optionArr.map((option, index) => (
              <AnswerBlockTest
                option={option}
                selected={response?.includes(index)}
                index={index}
                key={index}
                onClick={next_array[props.question] ? () => { } : onClick}
              />
            ))}
          </div>
        </div>
      );
    }
    if (props.activeQuestion.question_type === "Audio Recording") {
      jsx = (
        <VoiceRecorder
          response={response}
          handleVoice={next_array[props.question] ? () => { } : props.onChange}
          handleAudioEnd={next_array[props.question] ? () => { } : onAudioEnd}
        />
      );
    }
    if (props.activeQuestion.question_type === "Video Recording") {
      jsx = (
        <VideoRecorderComponent
          init={props.init}
          response={response}
          handleVideo={next_array[props.question] ? () => { } : props.onChange}
          handleAudioEnd={next_array[props.question] ? () => { } : onAudioEnd}
        />
      );
    }
    if (props.activeQuestion.question_type === "Diagram") {
      jsx = (
        <DrawDiagram
          data={props.activeQuestion}
          init={props.init}
          handleDiagram={next_array[props.question] ? () => { } : props.onChange}
        />
      );
    }
    if (props.activeQuestion.question_type === "Arrangement") {
      jsx = (
        <ArrangeSequence
          options={options}
          onSubmit={next_array[props.question] ? () => { } : props.onChange}
        />
      );
    }
    if (props.activeQuestion.question_type === "Matching") {
      jsx = (
        <MatchMaking
          response={props.activeQuestion.response}
          options={options}
          onSubmit={next_array[props.question] ? () => { } : props.onChange}
          disabled={next_array[props.question]}
        />
      );
    }
    return jsx;
  };

  return (
    <div className="take-test-wrapper-container">
      <div className="take-test-wrapper-question-container">
        <div className="take-test-header-question-container">
          <div className="take-test-header-container">
            <h1 className="text-3 survey-response-question" id='question_header'>{`Question ${props.question + 1
              } - `}</h1>
            <h1 id='question_type' className="text-3 survey-response-question survey-response-question-type">
              {getQuestionType(props.activeQuestion?.question_type)}
            </h1>
            <div className="take-test-question-timer-container">
              <QuestionTimer />
            </div>
          </div>
          <div className="take-test-header-wrapper">
            {props.activeQuestion.question_type !== "Scenario" && (
              <div className="take-test-question-header-container">
                <h1 className="header-1 take-test-question" id='question'>
                  {props.activeQuestion.question}
                </h1>
                <Form.Check
                  className="text-medium-bold"
                  type={"checkbox"}
                  id={`default-checkbox`}
                  label={`Mark for review`}
                  style={{ flex: "1" }}
                  checked={
                    props.activeQuestion.flagged
                      ? props.activeQuestion.flagged
                      : false
                  }
                  onChange={(e) => props.handleFlag(e.target.checked)}
                />
              </div>
            )}
            {(props.activeQuestion.question_type === "Audio Recording" ||
              props.activeQuestion.question_type === "Video Recording") && (
                <div className="take-test-wrapper-audio-answer-container">
                  <span className="text-1b take-test-wrapper-audio-answer-note">
                    Note:
                  </span>
                  <span className="text-1b" id='question_notes'>
                    {` Length of ${props.activeQuestion.question_type === "Audio Recording"
                      ? "audio"
                      : "video"
                      } should be max 2mins`}
                  </span>
                </div>
              )}
          </div>
        </div>
        <Row
          className={`${props.activeQuestion.question_type === "Single Choice" || props.activeQuestion.question_type === "Multiple Choice" || props.activeQuestion.question_type === "True/False" || props.activeQuestion.question_type === "Scenario" || props.activeQuestion.question_type === "Audio" || props.activeQuestion.question_type === "Video"
            ? "gap-2" : "survey-response-answer-inner-container"} test-response-answer-inner-container match-height ${props.activeQuestion.question_type === "Video Recording"
              ? "survey-response-answer-inner-container-video"
              : ""
            } ${props.activeQuestion.question_type === "Coding"
              ? "survey-response-answer-inner-container-coding"
              : ""
            }`}
        >
          {getOptionsTemplate(
            props.activeQuestion.options,
            props.response,
            props.onClick,
            props.onChange,
            props.onAudioEnd,
            props.handleLogoInput
          )}
        </Row>
      </div>
    </div>
  );
}
