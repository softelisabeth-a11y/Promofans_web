import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";

export const ContainerButtonAjout = styled.button`
width: 269px;
height: 64px;
padding: 16px, 8px, 16px, 8px;
border-radius: 20px;
gap: 18px;
display: flex;
 flex-direction: row;
justify-content: center;
align-items: center;
border-radius: 20px;
background: #F5F7FD;
box-shadow: 0px 1px 20px 0px rgba(84, 85, 254, 0.25);
border: none;
outline : none;


  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
   
  }

  span{
color: #A3AED0;
font-family : DM Sans;
font-size: 14px;
font-style: normal;
font-weight: 500;
line-height: 24px;

  }
  
`;
export const ButtonClic = styled.button`

    padding: 4px 8px;
    background-color: ${(props) => props.bg};
    border-radius: 8px;
    outline: none;
    border : none;
    width: ${(props) => props.width};
    /* height: ${(props) => props.height}; */
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 19px;
    color: var(--primary-white);

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
   
    ${(props) =>
    props.outline &&
    css`
      background-color: #FFF;
      /* border-color: #5455FE; */
      border : 1px solid #5455FE;
      color :#5455FE;
    `}

    ${(props) =>
    props.outlinePromo &&
    css`
      background-color: #FFF;
      border-radius: 4px;
      border: 1px solid #5455FE;
      color :#5455FE;
      width: 494px;
      height: 41px;

      
  @media ${devices.tablet} {
    background-color: #FFF;
      border-radius: 4px;
      border: 1px solid #5455FE;
      color :#5455FE;
      width: 300px;
      height: 41px;

  }

  @media ${devices.laptop} {
   
  }
    `}
    ${(props) =>
    props.outlinejeu &&
    css`
      background-color: #FFF;
      border-radius: 4px;
      border: 1px solid #5455FE;
      color :#5455FE;
      width: 494px;
      height: 41px;

      
  @media ${devices.tablet} {
    background-color: #FFF;
      border-radius: 4px;
      border: 1px solid #5455FE;
      color :#5455FE;
      width: 250px;
      height: 41px;

  }

  @media ${devices.laptop} {
   
  }
    `}
    ${(props) =>
    props.jeuMois &&
    css`
      border-radius: 5.291px;
      background: #F4F7FE;
      color :#A3AED0;
      width: 63px;
      height: 33px;
      font-family: Montserrat;
      font-size: 10.583px;
      font-style: normal;
      font-weight: 600;

      
  @media ${devices.tablet} {
    

  }

  @media ${devices.laptop} {
   
  }
    `}
  }

  span{
color: #A3AED0;
font-family : DM Sans;
font-size: 14px;
font-style: normal;
font-weight: 500;
line-height: 24px;

  }
  
`;


export const ContainairImageBg = styled.div`
    width: 100%;
    height: 200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;  
    background: url(${(props) => props.imgurl});
    background-size: 100%;
    background-repeat: no-repeat;
    padding : 10px 8px;
    
    @media ${devices.tablet} { 
      
    }

    @media ${devices.laptop} { 
      height: 200px;
    }    
`
export const Input = styled.input`
width: ${(props) => props.width};
height: ${(props) => props.height};
border: 1px solid #9D9D9D;
border-top-left-radius: 4px !important;
border-top-right-radius: 4px !important;
border-radius: 4px !important;
padding: 16px;
/* margin-top :10px; */
margin-bottom: 18px;

&:focus{
    border: 1px solid var(--primary-color);
    outline: none;
}

    ${(props) =>
        props.seach &&
        css`
     width: 85% ;
     height:40px ;
     border: none;
     outline:none ;
     &::placeholder{
        font-size: 18px;
        font-weight: 400;
     }

    `}

    @media screen and (max-width: 390px){
        height: 28px;
        &::placeholder{
            font-size: 14px;
         }
    }
    
`
export const Textearea = styled.textarea`
width: ${(props) => props.width};
height: ${(props) => props.height};
border: 1px solid #9D9D9D;
border-top-left-radius: 4px !important;
border-top-right-radius: 4px !important;
border-radius: 4px !important;
padding: 16px;
margin-top :10px;
margin-bottom: 10px;

&:focus{
    border: 1px solid var(--primary-color);
    outline: none;
}

    ${(props) =>
        props.seach &&
        css`
     width: 85% ;
     height:40px ;
     border: none;
     outline:none ;
     &::placeholder{
        font-size: 18px;
        font-weight: 400;
     }

    `}

    @media screen and (max-width: 390px){
        height: 28px;
        &::placeholder{
            font-size: 14px;
         }
    }
    
`
export const SelectInput = styled.select`
width: ${(props) => props.width};
height: ${(props) => props.height};
border: 1px solid #9D9D9D;
border-top-left-radius: 4px !important;
border-top-right-radius: 4px !important;
border-radius: 4px !important;
padding: 16px;
margin-top :10px;
margin-bottom: 10px;

&:focus{
    border: 1px solid var(--primary-color);
    outline: none;
}

    ${(props) =>
        props.seach &&
        css`
     width: 85% ;
     height:40px ;
     border: none;
     outline:none ;
     &::placeholder{
        font-size: 18px;
        font-weight: 400;
     }

    `}

    @media screen and (max-width: 390px){
        height: 28px;
        &::placeholder{
            font-size: 14px;
         }
    }
    
`
export const SelectList = styled.select`
width: ${(props) => props.width};
height: ${(props) => props.height};
color: #A3AED0;
padding: 7px 12px;
border-radius: 5.291px;
background: #F4F7FE;
font-family: Montserrat;
font-size: 10.583px;
font-style: normal;
font-weight: 600;
border: none;
outline : none;

${(props) =>
        props.search &&
        css`
     border: none;
     color: white;
     outline:none ;
     border-radius: 12px;
     background: #5455FE;
     /* &::placeholder{
        font-size: 18px;
        font-weight: 400;
     } */

    `}

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
   
  }

  option{
color: #A3AED0;
padding: 12px 12px;
background: #F4F7FE;
font-family: Montserrat;
font-size: 12px;

  }
  
`;
export const Image = styled.img`
width: ${(props) => props.width};
height: ${(props) => props.height};

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
   
  }

  option{
color: #A3AED0;
padding: 12px 12px;
background: #F4F7FE;
font-family: Montserrat;
font-size: 12px;

  }
  
`;
export const Option = styled.option`
color: #A3AED0;
padding: 7px 12px;
border-radius: 5.291px;
background: #F4F7FE;
font-family: Montserrat;
font-size: 10.583px;
font-style: normal;
font-weight: 600;
border: none;
outline : none;


  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
   
  }

  option{
color: #A3AED0;
padding: 12px 12px;
background: #F4F7FE;
font-family: Montserrat;
font-size: 12px;

  }
  
`;
export const SearchInput = styled.input`
     width: 200px;
    height: 39px;
    border: 1px solid #E0E0E0;
    padding: 10px;
   border-radius : 20px;
   background-color : #FFFFFF;
   outline: none;
    


  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 300px;
    height: 39px;
  }

`;
export const ContainerCard = styled.div`
width: 380px;
height: 202px;
border-radius: 15.118px;
background: #FFF;
display: flex;
padding: 8px 8px;
flex-direction: column;
align-items: center;
border: 2px solid rgb(233, 219, 232);



  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 450px;
height: 202px;
  }

  .header{
 width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;

  }
  .titre{
  color: #1B2559;
font-family: Montserrat;
font-size: 18.142px;
font-style: normal;
font-weight: 100;
line-height: 100%; /* 18.142px */
letter-spacing: -0.363px;

  }
  .containerButton{
 display: flex;
flex-direction: row;
justify-content: space-between;
gap:  10px;


  }

  @media screen and (max-width: 390px) {
   
  }
  @media screen and (max-width: 600px) {
  }

  .body{
  width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
padding-top : 20px;
padding-right :105px;


  }

  .statistique{
  width : 50%;
 display: flex;
flex-direction: column;
align-items: flex-start;

  }
  .nbre{
  display: flex;
flex-direction: row;
justify-content: flex-start;
align-items : center;
font-family: DM Sans;
font-style: normal;
font-weight: 700;
padding-top : 15px;
padding-bottom : 15px;
gap: 10px;

  }


  .container_statut{
    width : 100%;
 display: flex;
flex-direction: row;
justify-content: flex-start;
align-items : center;
font-family: DM Sans;
font-size: 12.094px;
font-style: normal;
font-weight: 700;
gap: 8px;
  }
  .container_check{
  width : 10px;
  height : 10px;
  border-radius: 10px;
 display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
  }

  .image_card{
    width: 104px;
    height: 104px;

  }
  
`;
export const ContainerSearchBar = styled.div`
width: 100%;
display: flex;
    flex-direction: column;
  align-items: center;
  gap: 15px;
  padding-top : 150px;


  @media ${devices.tablet} {
    display: flex;
    flex-direction: row;
    justify-content : space-between;
  align-items: center;
  padding: 8px 8px;

     
  }

  @media ${devices.laptop} {
   
  }
.retour{
  display :flex;
flex-direction: row;
justify-content : center;
align-items: center;
gap: 5px;
}
.search_container{
display :flex;
flex-direction: row;
justify-content : center;
align-items: center;
gap:5px;

}
.retour_text{
color: #5455FE;
font-family: Montserrat;
font-size: 18px;
font-style: normal;
font-weight: 700;
} 

.search_bar_responsive{
  display: none;

}

@media screen and (max-width: 390px) {
  .retour{
  display :none;

}

  }
  @media screen and (max-width: 600px) {
  }

  
`;

export const ContainerCardPromo = styled.div`
width: 100%;
height: auto;
display: flex;
padding: 10px;
flex-direction: column;
align-items: center;
border-radius: 12px;
background: #F5F7FD;


  @media ${devices.tablet} {
    width: 300px;
    height: auto;
  }

  @media ${devices.laptop} {
   
  }

 .container_option{
width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
padding :0;
height: 20px;
 }

 .bloq_del{
display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
gap: 5px;
 }

 .container_info{
  width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
padding : 15px 0;
 }
 .container_desc{
  width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
margin-bottom : 10px;
color: #969696;
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 600;

 }

  .smal_container{
    display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  }
  .titrepromo{
color: var(--gray-gray-500, #718096);
font-family: Montserrat;
font-size: 10px;
font-style: normal;
font-weight: bold;

  }
  .text_bloquer{
    color: #5455FE;
font-family: Montserrat;
font-size: 10px;
font-style: normal;
font-weight: bold;

  }

  .text_delete{
  color: #E53E3E;
font-family: Montserrat;
font-size: 10px;
font-style: normal;
font-weight: bold;

  }
  .pourcentage{
    color: #5455FE;
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 500;

  }


  .blue_prix{
color: #5455FE;
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 500;
line-height: 150%; /* 21px */
   
  }

  .container_pro{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap : 5px;
    font-family: Montserrat;
    font-size: 12px;
    font-style: normal;
    padding : 5px 0;
  
  }

  .container_compteur{
    background-color: #FFF;
      border-radius: 4px;
      border: 1px solid #5455FE;
      color :#5455FE;
      width: 270px;
      height: 41px;
      font-family: Montserrat;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      display: flex;
      justify-content: center;
      align-items: center;
  }
  
  
`;
export const ContainerCardJeuxMois = styled.div`
width: 100%;
height: auto;
display: flex;
padding: 10px;
flex-direction: column;
align-items: center;
border-radius: 12px;
background: #F5F7FD;



  @media ${devices.tablet} {
   
  }

  @media ${devices.laptop} {
    width: 300px;
    height: auto;
   
    
  }

 .container_option{
width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
 }

 
 .container_info{
  width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
padding : 15px 0;
 }
 .container_desc{
  width : 100%;
 display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
margin-bottom : 10px;
color: #969696;
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 600;

 }

  .smal_container{
    display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  }
  .gain_gagnant{
    width: 100%;
    display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  }
  .titre{
color: var(--gray-gray-500, #718096);
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 600;

  }
  .text_bloquer{
    color: #5455FE;
font-family: Montserrat;
font-size: 10px;
font-style: normal;
font-weight: 600;

  }

  .text_delete{
  color: #E53E3E;
font-family: Montserrat;
font-size: 10px;
font-style: normal;
font-weight: 600;

  }
  .pourcentage{
    color: #5455FE;
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 500;

  }


  .blue_prix{
color: #5455FE;
font-family: Montserrat;
font-size: 14px;
font-style: normal;
font-weight: 500;
line-height: 150%; /* 21px */
   
  }
  
  .container_compteur{
    background-color: #FFF;
      border-radius: 4px;
      border: 1px solid #5455FE;
      color :#5455FE;
      width: 280px;
      height: 41px;
      font-family: Montserrat;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      display: flex;
      justify-content: center;
      align-items: center;
  }

  .container_pro{
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap : 5px;
    font-family: Montserrat;
    font-size: 12px;
    font-style: normal;
    padding : 5px 0;
  
  }
  
`;

