import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";

export const ContainerCompte = styled.div`
  width: 100%;
  height: 240px;
  margin: 20px 0px 20px 20px;
  background-image: url(${(props) => props.ImgBg});
  background-size: 100% 100%;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 20%;
  }
`;

export const ContainerNbreTitreValidation = styled.div`
  width: 100%;
  height: 86%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-image: url(${(props) => props.ImgBg});
  background-size: 100% 100%;
`;
export const ContainerBoutton = styled.div`
  width: 100%;
  height: 14%;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  padding: 16px;
  border-top: 2px #5455fe solid;

  .titre_boutton {
    color: #000;
    font-family: Poppins;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    margin-right: 40px;
  }
  .boutton_voir {
    width: 28px;
    height: 28px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 8px;
    border-radius: 12px;
    background: #5455fe;
  }
`;
export const BlocIconSuccess = styled.div`
width:96%;
  height: 14%;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items:flex-end;
`;
export const NbreTitre = styled.div`
width:100%;
  height: 86%;
  padding:10px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;

  ${(props) =>
    props.autreDispo &&
    css`
      justify-content: center;
      align-items: center;
    `}
`;
export const Nbre = styled.div`
  color: #000;
  font-family: Poppins;
  font-size: 60px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;
export const Titre = styled.div`
  color: #5455fe;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;
