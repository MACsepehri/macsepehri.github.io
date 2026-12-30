
import { useState, useEffect } from "react";
import Header from "./components/Header";
import { Box, UpToDownLine } from "./style/StyleComponents";

export default function Home() {
    const [opacity, setVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisible(prev => !prev);
        }, 500);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <Header />
            <Box>
                <div id="header">
                    <span className="box-header-span active">Interview</span>
                    <span className="box-header-span diactive">My Life</span>
                    <span className="box-header-span diactive">Knowladge</span>
                </div>
                <div id="content">
                    <h1>
                        Hello, I'm Aryan{" "}
                        <UpToDownLine
                            style={{
                                opacity: opacity ? "0" : "100"
                            }}
                        >
                            |
                        </UpToDownLine>
                    </h1>
                </div>
            </Box>
        </>
    );
}
