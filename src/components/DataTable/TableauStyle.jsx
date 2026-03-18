import styled, { css } from "styled-components";
import { devices } from "../../Theme/Devices";
import { Uploader } from "rsuite";

export const ContainerGeneralTab = styled.div`
  width: 90%;
  padding: 20px;
  border: 1px #d1d1d1 solid;
  display: flex;
  flex-direction: column;
  justify-content: center;
  /* background: red; */
  /* margin-top: 150px; */

  @media ${devices.tablet} {
  }

  @media ${devices.laptop} {
    width: 98%;
    /* margin-top: 150px; */
    margin-left :30px;
  }

  .container_header{
  width: 100%;
display :flex;
flex-direction: row;
justify-content : space-around;
align-items: center;
gap:510px;
}
@media screen and (max-width: 390px) {
    .container_header {
      flex-direction: column;
      gap:10px;
    }
  }

  .search_container{
display :flex;
flex-direction: row;
justify-content : center;
align-items: center;
gap:5px;

}
@media screen and (max-width: 390px) {
    .search_container {
  
      /* flex-direction: column;
      gap:5px; */
     
    }
  }

  .p-button.p-button-warning {
    background: white !important;
    border: 1px #d1d1d1 solid !important;
  }

  .d-flex {
    display: flex;
    flex-direction: row !important;
    flex-wrap: wrap !important;
  }

  .bg-body-tertiary {
    background-color: white !important;
  }
  .table {
    background-color: var(--bs-body-bg) !important;
  }
  thead {
    background: #f4f4f4 !important;
  }
  th {
    color: #5a5a5a;
    font-family: Montserrat !important;
    font-size: 14px !important;
    font-weight: 600 !important;
  }
  td {
    color: #5a5a5a;
    font-family: Montserrat !important;
    font-size: 14px !important;
  }


  @media screen and (max-width: 390px) {
    .les_actions {
      display: flex;
      flex-direction: row;
      flex-wrap:wrap;
      justify-content: space-around;
      align-items:center;
      /* padding: 9px 10px; */
     
    }
  }

  .container_info_card{
    width: 100%;
    display: flex;
      flex-direction: row;
      justify-content: space-around;
      align-items:center;
  }
  .titre_info_card{
    color: #5a5a5a;
    font-family: Montserrat !important;
    font-size: 14px !important;
    font-weight: 600 !important;
  }

  .container-btn-tout-liste-jeux{
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    padding : 10px 0;
  }

`;

export const ContainerPagnination = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
`;

export const UploaderCustum = styled(Uploader)`
.rs-uploader-draggable .rs-uploader-trigger.rs-uploader-trigger-customize:not(.rs-uploader-trigger-disabled) .rs-uploader-trigger-btn:hover,
.rs-uploader-draggable .rs-uploader-trigger-drag-over .rs-uploader-trigger-btn.rs-uploader-trigger-customize:hover{
    border: none !important;
}

@media screen and (max-width: 390px){

    width: 252.83px;
    height: 148.167px;
}

&:hover{
    border: none !important;
}
`
export const PreviewImage = styled.div`
    width: 401px !important;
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
