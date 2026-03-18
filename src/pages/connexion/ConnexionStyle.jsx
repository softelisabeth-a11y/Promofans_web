import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";

export const ContainerGeneral = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 100vw;
    flex-direction: row;
  }
`;

export const ContainerConnexion = styled.div`
  display: none;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 70%;
    flex-direction: row;
    height: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  

  .container_left {
    width: 50%;
    height: 88%;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
    background: #eaf0fb;
  }
  .container_right {
    width: 50%;
    height: 88%;
    background: #5455fe;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
  }
  .bloc_img {
    width: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* background-color:yellow; */
  }
  .formulaire_input {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* padding: 20px; */
  }
  .titre {
    color: #000;
    margin-bottom: 10px;
    font-family: Montserrat;
    font-size: 15px;
    font-style: normal;
    font-weight: 600;
  }
`;

export const ResponsiveConnexion = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    display: none;
  }

  @media screen and (max-width: 390px) {
    
    .container_left {
      width: 100%;
      height: 88%;
      background: white;
    }
    .formulaire_input {
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      width: 100%;
      padding:20px;
      
    }
    .titre {
    color: #000;
    margin-bottom: 10px;
    font-family: Montserrat;
    font-size: 15px;
    font-style: normal;
    font-weight: 600;
  }
  }
`;

export const ContainerFormulaire = styled.div`
  width: 100%;
  height: 90%;
  background-color: white;
  padding-top: 40px;
  /* padding-bottom: 100px; */
  border-top-left-radius: 20px;
  border-bottom-left-radius: 20px;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 90%;
    flex-direction: row;
  }

  ${(props) =>
    props.formVariante &&
    css`
      display: none;
      @media ${devices.tablet} {
      }

      @media ${devices.laptop} {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        padding-top: 0;
        padding-bottom: 0;
        /* margin-top: 60px; */
        border-radius: 0px 20px 20px 0px;
        background: #eaf0fb;
      }
    `}
`;
export const ContainerInput = styled.div`
  width: 281px;
  height: 40px;
  margin-bottom: 20px;
  border: 1px #a6a4a4 solid;
  padding: 8px;
  border-radius: 5px;
  background: #eaf0fb;

  ${(props) =>
    props.autreStyle &&
    css`
      background: #5455fe;
      display: flex;
      font-size: 14px;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: white;
      cursor: pointer;
    `}
`;

export const MonInput = styled.input`
  width: 200px;
  height: 80%;
  margin-left: 20px;
  border: none;
  outline: none;
  background: #eaf0fb;

  &::placeholder {
    color: #a6a4a4;
    font-size: 14px;
  }
  &:focus {
    &::placeholder {
      color: #5455fe;
    }
  }
`;

// export const ContainerContactRestaurantLivreur = styled.div`
//   width: 50%;
//   display: flex;
//   flex-direction: row;
//   justify-content: space-between;
//   align-items: center;
//   margin-top: 30px;
//   border-radius: 8px;
//   border: 1px #f0f0f0 solid;
// `;
