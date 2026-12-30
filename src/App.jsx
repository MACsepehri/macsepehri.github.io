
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
                <div></div>
                <div>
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
