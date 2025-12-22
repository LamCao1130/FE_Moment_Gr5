import React from "react";
import MenuComponent from "../components/Menu";
import { Tabs } from "antd";
import QuestionComponent from "./QuestionComponent";

const items = [
  {
    key: "1",
    label: "DEPRESSION(Trầm cảm)",
    children: <QuestionComponent title="DEPRESSION(Trầm cảm)" />,
  },
  {
    key: "2",
    label: "ANXIETY(Lo âu)",
    children: <QuestionComponent title="ANXIETY(Lo âu)" />,
  },
  {
    key: "3",
    label: "STRESS(Căng thẳng)",
    children: <QuestionComponent title="STRESS(Căng thẳng)" />,
  },
];

export default function TestFeeling() {
  const onChange = (key) => {
    console.log(key);
  };
  return (
    <>
      <div>code vào chỗ này</div>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </>
  );
}
