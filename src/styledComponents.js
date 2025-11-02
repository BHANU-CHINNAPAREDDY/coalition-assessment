import styled, {createGlobalStyle} from "styled-components";

export const GlobalStyles = createGlobalStyle`
    *{
        box-sizing: border-box;
        margin: 0px;
        font-size: "Manrope";
    }
`

export const AppContainer = styled.div`
    background-color: #F6F7F8;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
    height: 100vh;
`;