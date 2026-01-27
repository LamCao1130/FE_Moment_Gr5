import { Button, Radio } from "antd";
import React, { useEffect, useState } from "react";
import questionService from "../services/TestServices";

export default function QuestionTest() {
  const [loading, setLoading] = useState(false);
  const [showQuestion, setShowQuestion] = useState(1);
  const [questionRender, setQuestionRender] = useState({});
  const [answers, setAnswers] = useState({});
  let listChoose = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  ];
  function shuffleArray(array) {
    const arr = [...array]; // copy, KHÔNG mutate state gốc
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  let [questions, setQuestions] = useState([]);
  useEffect(() => {
    let callQuesstion = async () => {
      setLoading(true);
      let res = await questionService.getAllQuestionsByTestId(1);
      let dataFake = shuffleArray(res.data);
      dataFake.forEach((item, index) => {
        item.chooseId = index + 1;
      });
      setQuestionRender(dataFake[0]);
      setLoading(false);
      setQuestions(dataFake);
    };
    callQuesstion();
  }, []);

  const handleSubmit = async () => {
    if (Object.keys(answers).length === 21) {
      let check = await questionService.checkPoint(answers);
      console.log(check);
    } else {
      alert("bạn phải hoàn thành tất cả các câu ");
    }
  };

  return loading ? (
    <p>Loading ...</p>
  ) : (
    <>
      <div>
        <h2>Bài kiểm tra cảm xúc Dass21</h2>
      </div>
      <div>
        {listChoose.map((item, index) => {
          const isAnswered = answers[item] !== undefined;
          return (
            <>
              <Button
                style={{
                  backgroundColor: isAnswered ? "#52c41a" : undefined,
                  color: isAnswered ? "white" : undefined,
                  marginRight: 8,
                  marginBottom: 8,
                }}
                onClick={() => {
                  setShowQuestion(item);
                  let questionChoose = questions.filter(
                    (q) => q.chooseId === item,
                  );
                  setQuestionRender(questionChoose[0]);
                }}
              >
                {item}
              </Button>
            </>
          );
        })}
      </div>
      <br />
      <br />
      <div>
        <QuestionContent
          idChoose={showQuestion}
          questionChoose={questionRender}
          answers={answers}
          setAnswers={setAnswers}
        />
      </div>
      <br />
      <br />
      <Button onClick={handleSubmit}>Hoàn thành</Button>
    </>
  );
}

function QuestionContent({ idChoose, questionChoose, answers, setAnswers }) {
  console.log(questionChoose);
  console.log(answers);
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div>
          <h4>
            {idChoose}
            {"  "}
            {questionChoose?.content}
          </h4>
        </div>
        <Radio.Group
          vertical
          name={`question-${questionChoose.id}`}
          value={answers[idChoose]?.answerId}
          onChange={(e) => {
            const answerId = e.target.value;
            const questionId = questionChoose.id;
            setAnswers((prev) => ({
              ...prev,
              [idChoose]: {
                questionId: questionChoose.id,
                answerId: e.target.value,
              },
            }));
            console.log({ questionId, answerId });
          }}
          options={questionChoose?.answers?.map((a) => ({
            value: a.id,
            label: a.content,
          }))}
        />
      </div>
    </>
  );
}
