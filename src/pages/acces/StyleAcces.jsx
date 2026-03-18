import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";

export const ContainerDashbord = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  cursor:pointer;
  /* background: white; */

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    flex-direction: row;
  
  }
`;

export const GeneralMenu = styled.div`
  width: 15%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  /* background-color:blue; */
`;
export const ComposantsDashbord = styled.div`
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items : center;

   /* background-color:blue; */


  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 85%;
  
  }
.components_container{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding-top : 50px;
    padding-left :40px;
    /* background-color: red; */
  
  }

  @media screen and (max-width: 390px) {
   
    .components_container{
   
    align-items: center;
    padding-top : 30px
  
  }
  }
  @media screen and (max-width: 600px) {
  }
.retour_text{
color: #5455FE;
font-family: Montserrat;
font-size: 18px;
font-style: normal;
font-weight: 700;
/* background-color: #00ff4c; */
} 

  .container_retour{
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    padding: 20px 20px;
    gap: 10px;
  
  }

  .container_body{
    width: 80%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .container_tableau{
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-top : 50px;
  }
 
  

  
`;
