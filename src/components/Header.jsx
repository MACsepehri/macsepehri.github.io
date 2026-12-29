import { Link } from "react-router-dom";
import { HeaderComponent, HeaderImage } from "../style/StyleComponents";

export default function Header() {
    return (
        <HeaderComponent>
            <div>
                <HeaderImage src="favicon.png" alt="favicon" />
            </div>
            <div style={{marginTop:'23px'}}>
                <nav>
                    <Link to={"/"}>Main Page</Link>
                    <Link to={"https://github.com/MACsepehri"} target="_blank">Github</Link>
                    <Link to={"https://github.com/MACsepehri/MACsepehri"} target="_blank">About Me</Link>
                </nav>
            </div>
        </HeaderComponent>
    )
}