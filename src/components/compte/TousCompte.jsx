import React from 'react';
import { useNavigate } from "react-router-dom";

//Images et icons
import Img1 from "../../assets/imgCompte/img1.jpg"
import {BouttonSuccess,IconDirection} from '../../assets/imgConnexion/iconSvg'

//Style
import {
    ContainerCompte,
    ContainerNbreTitreValidation,
    ContainerBoutton,
    BlocIconSuccess,
    NbreTitre,
    Nbre,
    Titre

}from './CompteStyle'

const TousCompte = ({image, nbre, tpc, onclickLink}) => {

    const navigate = useNavigate();
    return (
        <ContainerCompte onClick={()=>navigate(onclickLink)}>
            <ContainerNbreTitreValidation ImgBg={image}>
                <BlocIconSuccess>
                    <BouttonSuccess/>
                </BlocIconSuccess>
                <NbreTitre>
                    <Nbre>{nbre}</Nbre>
                    <Titre>{tpc} </Titre>
                </NbreTitre>
            </ContainerNbreTitreValidation>
            {/*<ContainerBoutton style={{backgroundColor:'#8abaed', borderRadius:'15px'}} >*/}
                {/*<span className='titre_boutton'>Voir plus de details</span>*/}
                {/*<span className='boutton_voir'><IconDirection/></span>*/}
            {/*</ContainerBoutton>*/}
        </ContainerCompte>
    );
}

export default TousCompte;
