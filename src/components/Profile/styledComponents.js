import styled from "styled-components";

export const ProfileContainer = styled.div`
    background-color: #FFFFFF;
    border-radius: 10px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 70%;
`
export const ProfileImage = styled.img`
    align-self: center;
    width: 130px;
`
export const Name = styled.p`
    color: #072635;
    font-size: 24px;
    font-weight: bold;
    align-self: center;
`
export const DetailsContainer = styled.div`
    display: flex;
    gap: 10px;
`
export const DetailsImage = styled.img`
    width: 35px;
`
export const Details = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
`
export const DetailsName = styled.p`
    color: #072635;
    font-size: 14px;
`
export const DetailsValue = styled.p`
    color: #072635;
    font-weight: bold;
    font-size: 14px;
`
export const ShowMoreButton = styled.button`
    background-color: #01F0D0;
    border-radius: 25px;
    color: #072635;
    border: none;
    outline: none;
    padding: 10px;
    cursor: pointer;
    margin-top: 10px;
`