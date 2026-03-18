import React from 'react';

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
import { useNavigate } from "react-router-dom";


const DetailCompte = ({image, nbre, tpc,adapterPage}) => {
    const navigate = useNavigate();
    return (
        <ContainerCompte onClick={()=>navigate(`compte/detail/${adapterPage}`)}>
            <ContainerNbreTitreValidation ImgBg={image}>
                <BlocIconSuccess>
                    <BouttonSuccess/>
                </BlocIconSuccess>
                <NbreTitre autreDispo>
                    <Nbre>{nbre}</Nbre>
                    <Titre>{tpc} </Titre>
                </NbreTitre>
            </ContainerNbreTitreValidation>
            <ContainerBoutton>
                <span className='titre_boutton'>Voir plus de details</span>
                <span className='boutton_voir'><IconDirection/></span>
            </ContainerBoutton>
        </ContainerCompte>
    );
}

export default DetailCompte;
