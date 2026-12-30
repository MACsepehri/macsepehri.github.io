
import { useState, useEffect } from "react";
import { Box, ImageBox, KnowladgeFlexBox, UpToDownLine } from "./style/StyleComponents";

const tabs = [
    { label: "Interview", id: "interview" },
    { label: "About Me", id: "about-me" },
    { label: "Knowladge", id: "knowladge" },
];

export default function Home() {
    const [opacity, setVisible] = useState(true);
    const [activeTab, setActiveTab] = useState("interview");

    useEffect(() => {
        const interval = setInterval(() => {
            setVisible(prev => !prev);
        }, 500);

        return () => clearInterval(interval);
    }, []);

    const contentByTab = {
        interview: (
            <>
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
                <p>I'm a 13-years-old programmer that loves Machine Learning.</p>
            </>
        ),
        "about-me": (
            <>
                <h1>About <span style={{color:"#4de8c0"}}>Me</span></h1>
                <pre>
    I started programming when I was 11 years old with python. It was
    such a nice time for me that. After that, I started web development
    using "Flask" framework in python. Then I started learning React,
    NextJS and PHP and a little bit C++. Right now, I'm focusing on
    Machine Learning (ML) for my feature.
                </pre>
            </>
        ),
        knowladge: (
            <>
                <h1>My <span style={{color:"#4de8c0"}}>Knowladge</span></h1>
                <div>
                    <KnowladgeFlexBox>
                        <ImageBox src="image/python.png" />
                        <ImageBox src="image/php.png" />
                        <ImageBox src="image/cpp.png" />
                    </KnowladgeFlexBox><br></br>
                    <KnowladgeFlexBox>
                        <ImageBox src="image/flask.png" />
                        <ImageBox src="image/react.png" />
                        <ImageBox src="image/nextjs.png" />
                    </KnowladgeFlexBox>
                </div>
            </>
        ),
    };

    return (
        <>
            <Box>
                <div id="header">
                    {tabs.map((tab) => (
                        <span
                            key={tab.id}
                            className={`box-header-span ${activeTab === tab.id ? "active" : "inactive"}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </span>
                    ))}
                </div>
                <div id="content">
                    {contentByTab[activeTab]}
                </div>
            </Box>
        </>
    );
}
