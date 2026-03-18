import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";
import { Uploader  } from "rsuite";

export const ContainerJeuMois = styled.div`
 width: 100%;
  height : auto;
  display: flex;
  flex-direction: column;
align-items: center;

  @media ${devices.tablet} {
    
  }

  @media ${devices.laptop} {
    flex-direction: row;
  justify-content: center;
  }

  .container_nav_vertical{
    width: 17.5%;
    height: 100vh;
  }
  .container_nav_horizontal{
    width: 82.5%;
    height: 100vh;
    padding :20px;
    display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
 
  }
  @media screen and (max-width: 390px) {
    .container_nav_vertical{
   display: none;
  }
  .container_nav_horizontal{
    width: 100%;
    padding-top : 150px;
    height: auto;
 
  }
  
  }
  @media screen and (max-width: 600px) {
  }

 
  .components_container{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding-top : 50px;
  
  }

  @media screen and (max-width: 390px) {
   
    .components_container{
   
    align-items: center;
    padding-top : 0px;
  
  }
  }
  @media screen and (max-width: 600px) {
  }


  .container_card{
    width: 100%;
    display : flex;
    flex-wrap : wrap;
    padding-top :20px;
   row-gap : 10px;
   column-gap : 10px;
   
  }

  
  

  
  
`;

export const UploaderCustum = styled(Uploader)`
.rs-uploader-draggable .rs-uploader-trigger.rs-uploader-trigger-customize:not(.rs-uploader-trigger-disabled) .rs-uploader-trigger-btn:hover,
.rs-uploader-draggable .rs-uploader-trigger-drag-over .rs-uploader-trigger-btn.rs-uploader-trigger-customize:hover{
    border: none !important;
}
 `

export const PreviewImage = styled.div`
width: 400px !important;
height: 235px !important;
display: flex;
justify-content: center;
align-items: center;
border-radius: 4px;
border: 1px solid #9D9D9D;
background: rgba(157, 157, 157, 0.10) !important;


.icon-container{
    height: 100%;
}

@media screen and (max-width: 390px){
    width: 252.83px !important;
    height: 148.167px !important;
}

@media screen and (min-width: 390px) and (max-width: 430px){
    width: 350.83px !important;
    height: 148.167px !important;
}
`
export const UploadeComponent = styled.img`
width: 50px !important;
height: 50px !important;
background-color : red;



@media screen and (max-width: 390px){
   
}

@media screen and (min-width: 390px) and (max-width: 430px){
   
}


`
export const ModalBodyContainer = styled.div`
 width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

  .label_upload{
  color: #707070;
  font-family: Montserrat;
  font-size: 15px;
  font-weight: 400;
  text-align :left;
  width: 100%;
  padding-left : 35px;

  }

  .container_button{
    width: 90%;
    display: flex;
    flex-direction:row;
    justify-content: space-between;
    align-items: center;
 
  }


`
export const ContainerListePromo = styled.div`
   width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;

  @media ${devices.tablet} {
    height : 100vh;
    flex-direction: row;
  justify-content: center;
  }

  @media ${devices.laptop} {

  }

  .container_nav_vertical{
    width: 17.5%;
    height: 100vh;
  }

  @media screen and (max-width: 390px) {
    .container_nav_vertical{
     display: none;
  }

  
  }
  @media screen and (max-width: 600px) {
  }
  .container_nav_horizontal{
    width: 82.5%;
    height: 100vh;
    padding :20px;
    display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
 
  }
  @media screen and (max-width: 390px) {
  
  .container_nav_horizontal{
    width: 100%;
    height: auto;
  }
  }
  @media screen and (max-width: 600px) {
  }

  .components_container{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  
  }

  .container_body{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
   
  }
  .titre{
 color: var(--gray-gray-700, #2D3748);
font-family: Montserrat;
font-size: 18px;
font-style: normal;
font-weight: 700;
padding : 10px;
   
  }
  /* .container_body{
    width: 100%;
    display : flex;
    flex-wrap : wrap;
    padding-top :20px;
   row-gap : 10px;
   column-gap : 10px;
   
  } */

  
  
  

`
export const ContainerListeJeuMois = styled.div`
   width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;

  @media ${devices.tablet} {
    height : 100vh;
    flex-direction: row;
  justify-content: center;
  }

  @media ${devices.laptop} {

  }

  .container_nav_vertical{
    width: 17.5%;
    height: 100vh;
  }

  @media screen and (max-width: 390px) {
    .container_nav_vertical{
     display: none;
  }

  
  }
  @media screen and (max-width: 600px) {
  }
  .container_nav_horizontal{
    width: 82.5%;
    height: 100vh;
    padding :20px;
    display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
 
  }
  @media screen and (max-width: 390px) {
  
  .container_nav_horizontal{
    width: 100%;
    height: auto;
  }
  }
  @media screen and (max-width: 600px) {
  }

  .components_container{
    padding-top:100px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  
  }

  @media screen and (max-width: 390px) {
  
  .components_container{
    padding-top:32px;
  }
  }
  @media screen and (max-width: 600px) {
  }

  .container_body{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
   
   
  }
  .container_card{
    width: 100%;
    display : flex;
    flex-wrap : wrap;
    padding-top :5px;
   row-gap : 20px;
   column-gap : 20px;
   /* background-color:red */
  
  }

  .titre{
 color: var(--gray-gray-700, #2D3748);
font-family: Montserrat;
font-size: 18px;
font-style: normal;
font-weight: 700;
   
  }
  /* .container_body{
    width: 100%;
    display : flex;
    flex-wrap : wrap;
    padding-top :20px;
   row-gap : 10px;
   column-gap : 10px;
   
  } */

  
 
  

`
