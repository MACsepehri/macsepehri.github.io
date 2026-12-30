import styled, { createGlobalStyle, keyframes } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: 'IranSans';
        src: url('font/font.woff') format('woff');
        font-display: swap;
    }
    *, *::before, *::after { box-sizing: border-box; font-family: 'IranSans', system-ui, sans-serif; }
    html {
        scroll-snap-type: y proximity;
        scroll-snap-stop: normal;
    }
    body {
        margin: 0;
        padding: 0;
        transition: color 200ms ease, background-color 200ms ease;
    }
    a {
        text-decoration: none;
        color: #6a6a6a;
        font-size: 14px;
    }
    a:hover { text-decoration: underline; }
`;

export const HeaderComponent = styled.header`
    width: 600px;
    border-radius: 30px;
    border: 2px solid #e0e0e0;
    background: #eee;
    margin: auto;
    text-align: center;
    padding: 30px;
    margin-top: 30px;
    display: flex;
    justify-content: space-between;
    position: fixed;
    left: 50%;
    transform: translateX(-50%);

    nav a {
        margin: 20px;
    }
`

export const HeaderImage = styled.img`
    max-width: 64px;
    max-height: 64px;
    border-radius: 100%;
`

export const Box = styled.div`
    width: 600px;
    height: 400px;
    border: 2px solid #e0e0e0;
    background: #eee;
    border-radius: 30px;
    position: absolute;
    top: 50%;
    right: 50%;
    transform: translate(50%,-50%);

    div {
        width: 100%:
        height: 100%;
        position: absolute;
        top: 50%;
        right: 50%;
        transform: translate(50%,-50%);
    }
`

export const UpToDownLine = styled.span`
    font-size: 42px;
`