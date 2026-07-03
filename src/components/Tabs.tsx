import { TabItem } from "../interfaces/interfaces";
import { useState } from "react";

interface TabsViewProps {
  items: TabItem[];
  onChange: (item:TabItem) => void;
}


export const Tabs = ({ items, onChange }: TabsViewProps) =>
{
  const [selected, setSelected] = useState<number | null>(items.length >= 0 ? 0 : null);

  const handleClick = (index: number, item : TabItem) => {
    setSelected(index);
    onChange(item);
  }
  if (selected === null) {
    return null;
  }
  return (<div className="tabs-container">

      <div className="tabs__navigator">
    {
        items?.map((item, index) => (
          <TabView
            index={index}
            active={index === selected}
            item={ item }
            onClick={handleClick}
          />
      ))
    }
      </div>
      <div className="tabs__item">
    {
        items?.map((item, index)=> (
          <>{selected === index && <item.content
            key={item.id}
          />}</>
        ))
    }
      </div>
  </div>);
}

interface TabViewProps {
  index: number;
  active: boolean;
  item: TabItem;
  onClick: (index: number, item: TabItem) => void;
}
const TabView = ({index, active, item, onClick}:TabViewProps) => {
  return active ? <div>{item.title}</div> :
    <button onClick={() => onClick(index, item)}>{item.title}</button>
}
