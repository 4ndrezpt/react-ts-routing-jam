import { createContext  } from "react";


type ThemeContextProps = {
  dark: boolean;
  setDark: ()=>void;
}
//const Theme = createContext<string>("light");

export const ThemeContext = createContext<ThemeContextProps>({
  dark: false,
  setDark : () => {}
})
