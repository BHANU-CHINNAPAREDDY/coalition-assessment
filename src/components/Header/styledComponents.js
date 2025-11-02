import styled from 'styled-components';

export const HeaderContainer = styled.div`
    background-color: #FFFFFF;
    border-radius: 50px;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    font-family: "Manrope";
    position: fixed;
    top: 10px;
    left: 10px;
    right: 10px;
`;
export const HeaderLogo = styled.img`
    width: 130px;
`

export const NavigationItemsContainer = styled.div`
    display: flex;
    align-items: center;
`
export const NavigationItem = styled.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 20px;
    cursor: pointer;
    color: #072635;
    background-color: ${props=> props.$active?"#01F0D0": "transparent"};
    padding: 10px 15px;
    border-radius: 20px;
`
export const NavigationItemImage = styled.img`
    width: 15px;
    cursor: pointer;
`
export const NavigationItemText = styled.p`
    font-family: "Manrope";
    font-size: 15px;
`
export const NavbarRightContainer = styled.div`
    display: flex;
    align-items: center;
    column-gap: 20px;
`
export const DoctorDetailsContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`
export const DoctorImage = styled.img`
    width: 40px;
`
export const DoctorDetails = styled.div`
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: center;
    gap: 2px;
    padding-right: 10px;
`
export const DoctorName = styled.p`
    font-size: 14px;
    color: #072635;
    margin: 0px;
`
export const DoctorSpecialization = styled.p`
    font-size: 14px;
    color: #707070;
    margin: 0px;
`;
export const MoreSettingsIcon = styled.img`
    height: 15px;
    cursor: pointer;
    padding: 0px 10px;
`