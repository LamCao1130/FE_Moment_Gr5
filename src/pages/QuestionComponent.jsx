import { Radio, Tabs } from "antd";
import React from "react";
import { useEffect } from "react";
import questionService from "../services/TestServices";

export default function QuestionComponent() {
  const items = [
    {
      key: "1",
      label: "Depression",
      children: <TabContent questionType="DEPRESSION" testId={1} />,
    },
    {
      key: "2",
      label: "Anxiety",
      children: <TabContent questionType="ANXIETY" testId={1} />,
    },
    {
      key: "3",
      label: "Stress",
      children: <TabContent questionType="STRESS" testId={1} />,
    },
  ];

  const onChange = (key) => {
    console.log(key);
  };
  return (
    <div>
      <Tabs items={items} onChange={onChange} />
    </div>
  );
}

function TabContent({ questionType, testId }) {
  const [questions, setQuestions] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  useEffect(() => {
    let callQuesstion = async () => {
      setLoading(true);
      let res = await questionService.getAllQuestionsByTypeAndTestId(
        questionType,
        testId,
      );
      setQuestions(res.data);
      setLoading(false);
      console.log(res);
    };
    callQuesstion();
  }, [questionType]);

  return (
    <>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {questions?.map((q, i) => {
            return (
              <>
                <div>
                  <h4>
                    {i + 1}. {q.content}
                  </h4>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Radio.Group
                    vertical
                    name={`question-${q.id}`}
                    onChange={(e) => {
                      const answerId = e.target.value;
                      const questionId = q.id;

                      console.log({ questionId, answerId });
                    }}
                    options={q.answers.map((a) => ({
                      value: a.id,
                      label: a.content,
                    }))}
                  />
                </div>
              </>
            );
          })}
        </>
      )}
    </>
  );
}
