import styled from "styled-components";

export const LabResultsContainer = styled.div`
    background-color: #FFFFFF;
    border-radius: 10px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 28%;
`
export const Heading = styled.p`
    color: #072635;
    font-size: 24px;
    padding-bottom: 5px;
`
export const ResultsContainer = styled.ul`
    list-style-type: none;
    padding: 0px;
    display: flex;
    flex-direction: column;
    overflow-y: scroll;
`
export const ResultContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 10px;
`
export const ResultName = styled.p`
    color: #072635;
`
export const DownloadIcon = styled.img`
    width: 12px;
    height: 12px;
    cursor: pointer;
`