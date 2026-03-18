import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";

export const MesComptes = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top : 150px;
  gap : 10px;

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    padding-top : 0px;
    margin-top:150px;
   row-gap : 15px
  }
`;

// export const ContainerPagnination = styled.div`
//   display: flex;
//   flex-direction: row;
//   justify-content: flex-start;
// `;
