import { Tabs } from "../components/Tabs"
import { TabItem } from "../interfaces/interfaces";
import { v4 as uuid } from "uuid";

export const About = () => {
  function contentJSX() {
    return <div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates repellendus similique magni excepturi qui voluptas magnam tempore nemo possimus. Quis molestias impedit placeat voluptates mollitia quia corrupti amet ut incidunt?</div>;
  }
  const defaultItems: TabItem[] = [
    {
      id: uuid(),
      title: "Tab-1",
      content: contentJSX
    },
    {
      id: uuid(),
      title: "Tab-2",
      content: contentJSX
    },
    {
      id: uuid(),
      title: "Tab-3",
      content: contentJSX
    }
  ]

  const handleChange = (item: TabItem) => {
    console.log(item.title);
  }

  return (<main>
    <h1>About Us</h1>
    <Tabs
      items={ defaultItems }
      onChange={handleChange}
    ></Tabs>
  </main>)
}
