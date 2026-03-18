import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";

export const ContainerNavHorizontal = styled.div`
  display: none;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    max-width: 241px;
    height :100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    position : fixed;
    /* justify-content: space-between; */
    background-color: #ffffff;
    /* background-color: red; */
    /* background: url(${(props) => props.imgurl}); */
  }

  .container_logo {
    width: 100%;
    height: 15vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0px 60px;
    /* background-color : green; */
  }

  @media screen and (max-width: 390px) {
  }

  @media screen and (max-width: 600px) {
  }
`;
export const ContainerBottom = styled.div`
  display: none;
  /* background-color : yellow; */

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 100%;
    height: 87vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding-top: 50px;
    background: url(${(props) => props.imgurl});
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }

  .linksMenu {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    padding: 5px 60px;
    align-items: center;
    text-decoration: none;
    color: rgba(243, 238, 238, 0.699);
    margin: 10px 0;
    gap: 13px;
    /* border: 2px solid green; */
  }

  .linksMenu:hover {
    /* text-decoration:none;
    color:var(--primary-black) ; */
  }
  @media screen and (max-width: 390px) {
  }
  @media screen and (max-width: 600px) {
  }
`;
export const ContainerNavBarVertical = styled.div`
  display: none;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 1050px;
    /* padding: 15px; */
    position: fixed;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background-color: #ffffff;
    padding: 0 10px;
  }

  .container_titre {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .container_options {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .container_profil {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }

  .opt_langage {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }

  .profil {
  }
  .green_point {
    position: relative;
    left : 50px;
    top: 8px;
  }

  .user {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    margin-right: 10px;
    font-size : 12px;
  }

  select {
    border: none;
    outline: none;
  }
  option {
    font-weight: bold;
  }

  @media screen and (max-width: 390px) {
    select {
      border: none;
      outline: none;
    }
    option {
      font-size: 10px;
    }
  }
  @media screen and (max-width: 600px) {
  }

  .container_noti{
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    position: relative;
    background-color: 'green';
  }
  .notification{
   padding :5px 10px;
   border-radius : 100px;
   background-color :#3498ff;
   color: #ffffff;
   font-weight : 600;
   cursor: pointer;
   position: absolute;
  top: 0;
  left: 0%;
  transform: translateX(-50%);
  animation: moveAnimation 3s infinite alternate;
  }

  @keyframes moveAnimation {
  0%, 100% {
    top: 0;
  }
  50% {
    top: 20px; /* Vous pouvez ajuster la distance verticale selon vos besoins */
  }
}
`;
export const HeaderRespContainer = styled.div`
  width: 100%;
  position:fixed;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-right:20px;
  background-color : white;

  @media ${devices.tablet} {
    display: none;
  }

  @media ${devices.laptop} {
    display: none;
  }

  .container_logo {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding : 0 10px;
  }

  .bottom_container {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
   padding : 0 10px;
  }
  .container_optionsRes {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
  .container_profilRes {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }

  .green_pointRes {
    position: relative;
    right: 20px;
    top: 18px;
  }

  .container_menu {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 10px;
    background-color: #5455fe;

  }

  .linksMenuResp {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    padding: 5px 60px;
    align-items: center;
    text-decoration: none;
    color: var(--primary-white);
    margin: 5px 0;
    gap: 13px;
    /* border: 2px solid green; */
  }

  @media screen and (max-width: 390px) {
    select {
      border: none;
      outline: none;
    }
    option {
      font-size: 10px;
    }
  }
  @media screen and (max-width: 600px) {
  }
`;
export const MenueExportContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;

  @media ${devices.tablet} {
    
  }

  @media ${devices.laptop} {

  }

  .container_nav_vertical{
    max-width: 1237px;
    min-width : 1237px;
    height: 100vh;
    background-color : #00ff22;
  }

  .container_bottom{
    
  }
  .container_nav_horizontal{
    max-width: 1237px;
    min-width : 1237px;
    height: 100vh;
    padding :20px 50px;
    padding-left : 170px;
    display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
  
  }

  .components_container{
    width: 100%;
    height :1000px;
    background-color : #3012d6;
  
  }

  @media screen and (max-width: 390px) {
   
  }
  @media screen and (max-width: 600px) {
  }
`;
