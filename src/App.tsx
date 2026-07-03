import { useState, useContext, useEffect } from "react";
import { ThemeContext } from "./context/themeContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";


export const App = () => {
  const localValue = window.matchMedia('(prefers-color-scheme: dark}').matches;
  const initialValue = localStorage.getItem("data-theme") ? localStorage.getItem("data-theme") : localValue;
  const [isDark, setIsDark] = useState(initialValue);
  const { dark, setDark } = useContext(ThemeContext);

  useEffect(() => {

    localStorage.setItem("data-theme", JSON.stringify(isDark));

  },[isDark])
  return (
    <ThemeContext.Provider
      value={{
        dark: isDark,
        setDark: setIsDark
      }}
    >
    <div className="App"
    data-theme={isDark ? "dark" : "light"}
  >
        <Navbar
          title="Fetch-products"
          subheading="Todo-app made with TS using custom Forms/hooks"
          isChecked={isDark}
          handleChange={()=>setIsDark(!isDark)}
        ></Navbar>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/products" element={<Products></Products>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="/*" element={<NotFound></NotFound>}></Route>
        </Routes>
    <Footer></Footer>
      </div>
    </ThemeContext.Provider>
      );
}
