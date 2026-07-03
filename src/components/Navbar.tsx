import { useState, useContext } from "react";
import { ThemeContext } from "../context/themeContext";


interface NavbarProps {
  title : string;
  subheading?: string;
  handleChange?: ()=> void;
  isChecked: boolean;
}

export const Navbar = ({title, subheading, handleChange, isChecked=false}:NavbarProps) => {
  const { dark, setDark } = useContext(ThemeContext);
  const [val, setVal] = useState<boolean>(isChecked);



    return (
        <nav>
            <div className="logo">
              <h3>
                <a href="/">Zain-Logo</a>
              </h3>
        </div>
        <div><h3>
          {title}
        </h3></div>
            <div className="Menu-options">
              <div className="menu__theme">
                <input type="checkbox"
                className="toggle"
                id="theme-toggle"
                onChange={handleChange}
                checked={isChecked}
                />
            <label htmlFor="theme-toggle">{ !dark ? "Light" : "Dark" }</label>
              </div>
          <h6><label htmlFor="dropdown-toggle">{subheading ? subheading : "Menu"}</label>
            <input type="checkbox" id="dropdown-toggle"
                  />
                </h6>
                <div className="dropdown">
                  <ul>
                    <li><a href="/products">Products</a></li>
                    <li><a href="/about">About us</a></li>
                    <li><a href="/faq">FAQ</a></li>
                  </ul>
                </div>
            </div>
        </nav>
    );
}
