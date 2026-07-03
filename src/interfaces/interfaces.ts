import { JSX } from "react/jsx-runtime";


export interface TabItem {
  id: string;
  title: string;
  content: ()=>JSX.Element;
}
