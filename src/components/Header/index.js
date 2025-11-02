import { useState } from "react";
import { DoctorDetails, DoctorDetailsContainer, DoctorImage, DoctorName, DoctorSpecialization, HeaderContainer, HeaderLogo, MoreSettingsIcon, NavbarRightContainer, NavigationItem, NavigationItemImage, NavigationItemsContainer, NavigationItemText } from "./styledComponents";

const Header = ()=>{
    const [active, setActive] = useState('patients');
    const onChangeActive = activeItem => setActive(activeItem);
    return(
        <HeaderContainer>
            <HeaderLogo src="/TestLogo.svg" alt="logo"/>
            <NavigationItemsContainer>
                <NavigationItem onClick={()=>onChangeActive("overview")} $active={active === "overview"}>
                    <NavigationItemImage src="/overview.svg" alt="overview-img"/>
                    <NavigationItemText>Overview</NavigationItemText>
                </NavigationItem>
                <NavigationItem onClick={()=>onChangeActive("patients")} $active={active === "patients"}>
                    <NavigationItemImage src="/patients.svg" alt="patients-img"/>
                    <NavigationItemText>Patients</NavigationItemText>
                </NavigationItem>
                <NavigationItem onClick={()=>onChangeActive("schedule")} $active={active === "schedule"}>
                    <NavigationItemImage src="/schedule.svg" alt="schedule-img"/>
                    <NavigationItemText>Schedule</NavigationItemText>
                </NavigationItem>
                <NavigationItem onClick={()=>onChangeActive("message")} $active={active === "message"}>
                    <NavigationItemImage src="/message.svg" alt="message-img"/>
                    <NavigationItemText>Message</NavigationItemText>
                </NavigationItem>
                <NavigationItem onClick={()=>onChangeActive("transactions")} $active={active === "transactions"}>
                    <NavigationItemImage src="/transactions.svg" alt="transactions-img"/>
                    <NavigationItemText>Transactions</NavigationItemText>
                </NavigationItem>
            </NavigationItemsContainer>
            <NavbarRightContainer>
                <DoctorDetailsContainer>
                    <DoctorImage src="/senior-women-doctor.png" alt="doctor-png"/>
                    <DoctorDetails>
                        <DoctorName>Dr. Jose Simmons</DoctorName>
                        <DoctorSpecialization>General Practitioner</DoctorSpecialization>
                    </DoctorDetails>
                    <NavigationItemImage src="/settings.png" alt="settings-icon"/>
                    <MoreSettingsIcon src="/vertical-dots.png" alt="more-settings-icon"/>
                </DoctorDetailsContainer>
            </NavbarRightContainer>
        </HeaderContainer>
    )
}
export default Header