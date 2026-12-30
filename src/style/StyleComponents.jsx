import styled, { createGlobalStyle, keyframes } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: 'IranSans';
        src: url('font/font.woff') format('woff');
        font-display: swap;
    }
    @font-face {
        font-family: 'FiraCode';
        src: url('font/code.ttf');
        font-display: swap;
    }
    *, *::before, *::after { box-sizing: border-box; font-family: 'IranSans'; color: white; }
    html {
        scroll-snap-type: y proximity;
        scroll-snap-stop: normal;
    }
    body {
        margin: 0;
        padding: 0;
        transition: color 200ms ease, background-color 200ms ease;
        background: #0d0d12;
    }
    a {
        text-decoration: none;
        color: #4de8c0;
        font-size: 14px;
    }
    a:hover { text-decoration: underline; }
`;

export const Box = styled.div`
    width: 600px;
    height: 400px;
    border: 1px solid rgba(77, 232, 192, 0.25);
    background: linear-gradient(to bottom, #14141c, #101820);
    border-radius: 30px;
    position: absolute;
    top: 50%;
    right: 50%;
    transform: translate(50%,-50%);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

    #content {
        width: 100%:
        height: 100%;
        position: absolute;
        top: 50%;
        right: 50%;
        transform: translate(50%,-50%);
    }

    #header {
        width: 100%;
        display: flex;
        gap: 30px;
        justify-content: center;
        margin-top: 10px;
    }

    #header span {
        transform: translateY(10px);
        cursor: pointer;
        color: #6b7280;
        transition: color 200ms ease;
    }

    #header .active {
        color: #4de8c0;
    }

    #header .inactive {
        color: #6b7280;
    }

    #content pre {
        white-space: pre-wrap;
        width: 500px;
        font-family: 'FiraCode';
        background: #26262f;
        padding: 20px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    }
`

export const UpToDownLine = styled.span`
    font-size: 42px;
`

export const ImageBox = styled.img`
    max-width: 80px;
    max-height: 80px;
    border-radius: 20px;
`

export const KnowladgeFlexBox = styled.div`
    display: flex;
    gap: 15px;
`