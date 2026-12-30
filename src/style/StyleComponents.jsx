import styled, { createGlobalStyle, keyframes } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: 'IranSans';
        src: url('font/font.woff') format('woff');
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

export const HeaderComponent = styled.header`
    width: 600px;
    border-radius: 30px;
    border: 1px solid rgba(77, 232, 192, 0.4);
    background: #1a1a22;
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
    }

    #header span {
        transform: translateY(10px);
        cursor: pointer;
        color: #6b7280;
    }

    #header .active {
        color: #4de8c0;
    }
`

export const UpToDownLine = styled.span`
    font-size: 42px;
`