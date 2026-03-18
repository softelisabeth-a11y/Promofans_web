import React, { useState, useEffect, useLayoutEffect } from "react";
import { ContainerCardJeuxMois } from "./StyleGlobaux";
import { Image } from "react-bootstrap";
import bloquerIcon from "../../assets/components/bloquerIcon.png";
import deleteIcon from "../../assets/components/deleteIcon.png";
import { ButtonClic } from "./StyleGlobaux";
import moment from "moment";
import { AiFillUnlock } from "react-icons/ai";
import { getIdFunction, routeVerifyTirageJeu, routeTirageJeu, linkImg} from "../mesFonction/Function";
import { useNavigate } from "react-router-dom";
import { ContainairImageBg } from "./StyleGlobaux";
import desactPromo from '../../assets/components/desactPromo.png'

const CardJeuMois = ({
  leJeu,
  onClick,
  onClickStatut,
  onClickLancement,
  choiTirage,
  startUp
}) => {
  const { img, titre, desc_jeu, date_deb, date_fin, etat_jeu, gain, nbre_gagnant, statut, id_jeu } =
    leJeu;
   const gainUnitaire = gain / nbre_gagnant
  // const per = ((item.prix - item.pp) / item.prix) * 100;
  // let tauxReductionArrondi = per.toFixed(1);
  // Date de fin
  const navigate = useNavigate();

  const [compteur, setCompteur] = useState(false);
  const [verify, setVerify] = useState(false);


  // getIdFunction(routeVerifyTirageJeu, id_jeu)
  //   .then((us) => {
       
  //   })
  //   .catch((error) => {
      
  //     // console.log(error)
  //   });

    


  useLayoutEffect(() => {
  
getIdFunction(routeVerifyTirageJeu, id_jeu)
    .then((us) => {
     
      if (us.length > 0) {
        setVerify(true)
      } else {
        setVerify(false)
      }
    })
    .catch((error) => {
 
      console.log("error", error)
      setVerify(false)
      // console.log(error)
    });

    // Date de fin
    const dateFin = new Date(date_fin); // Remplacez par votre date de fin

    // Fonction pour mettre à jour le décompte chaque seconde
    function mettreAJourDecompte() {
      const maintenant = new Date();
  
      const differenceEnMillisecondes = dateFin - maintenant;

     
      if (differenceEnMillisecondes <= 0) {
        // La date de fin est atteinte, faites quelque chose ici
        clearInterval(interval); // Arrêtez de mettre à jour le décompte
        setCompteur(true)
   
      } else {
        const jours = Math.floor(differenceEnMillisecondes / (1000 * 60 * 60 * 24));
        const heures = Math.floor((differenceEnMillisecondes % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((differenceEnMillisecondes % (1000 * 60 * 60)) / (1000 * 60));
        const secondes = Math.floor((differenceEnMillisecondes % (1000 * 60)) / 1000);
    
      setCompteur(`${jours} Jrs: ${heures} Hrs: ${minutes} Min: ${secondes} sec`);
      }
    }
    
    // Appelez la fonction chaque seconde
   
    const interval = setInterval(mettreAJourDecompte, 1000);
    
    
      }, []);
  return (
    <ContainerCardJeuxMois>
      <div className="container_option">
        {/* <span className="titre">Oliver Liam</span> */}
        {statut ?
          <div className="smal_container">
         <AiFillUnlock size={15} color='#542daf'/>
          <span
            className="text_bloquer"
            onClick={onClickStatut}
            style={{ cursor: "pointer", textDecoration : "underline",  textDecorationColor: "#0b3fcf" }}
          >
            DEBLOQUER
          </span>
        </div>

        :

        <div className="smal_container">
          <Image src={bloquerIcon} />
          <span
            className="text_bloquer"
            onClick={onClickStatut}
            style={{ cursor: "pointer", textDecoration : "underline",  textDecorationColor: "#0b3fcf" }}
          >
            BLOQUER
          </span>
        </div>
        
      }
        <div className="smal_container">
          <Image src={deleteIcon} />
          <span
            className="text_delete"
            onClick={onClick}
            style={{ cursor: "pointer" , textDecoration : "underline",  textDecorationColor: "#cf180b"}}
          >
            SUPPRIMER
          </span>
        </div>
      </div>

      <ContainairImageBg imgurl={linkImg+img}>

         {
            statut == true ? <Image src={desactPromo}/> : ""
          }
         
         </ContainairImageBg>

      <div className="container_info">
        <div className="gain_gagnant">
          <span className="blue_prix">Gain du jeu : {gain} € </span>
          <span className="blue_prix">Gagnants : {nbre_gagnant} </span>
          {/* <span
            className="black_prix"
            style={{ color: "black", textDecoration: "line-through" }}
          >
            {" "}
            500 f
          </span> */}
        </div>
        {/* <span className="pourcentage">50 % de réduction</span> */}
      </div>

      <div className="container_desc" style={{color:"#37a88a"}}>
        <span> Titre: {titre.toLowerCase()}</span>
      </div>

      <div className="container_desc">
        <span> Description: {desc_jeu.toLowerCase()}</span>
      </div>


    
      {
      
      !etat_jeu ? 
        <ButtonClic
          bg="#5455FE"
          outlinejeu
          style={{ cursor: "pointer" }}
          onClick={onClickLancement}
        >
          Lancer le jeu
        </ButtonClic>

      :

      <>
      {
        new Date(date_fin) - new Date() <= 0 ? 
      <>
      {
        verify ? 
      //   <div className="container_compteur"  style={{cus}}>
      // Voir gagnants
      // </div>
      <ButtonClic
      bg="#5455FE"
      outlinejeu
      onClick={() => navigate(`/jeuMois/listeGagnantJeu/${id_jeu}`)}
    >
      Voir gagnants
    </ButtonClic>
      :
      // <div className="container_compteur" onClick={()=>tirageGagnant(routeTirageJeu, nbre_gagnant, id_jeu)}>
      // Choisir Gagnant
      // </div>
      <ButtonClic
      bg="#5455FE"
      outlinejeu
      
      onClick={() => choiTirage(routeTirageJeu, nbre_gagnant, titre, gainUnitaire, id_jeu)}
    >
      Choisir Gagnant
    </ButtonClic>
      }
    </>
      
       :
       <div className="container_compteur">
       Fin dans : {compteur}
       </div>
      }

      
      </>
    
    }


  <div className='container_pro'>
  
{

etat_jeu == false &&
  <ButtonClic
              bg="#00972F"
              width="40%"
              onClick={() => startUp(id_jeu)}
            >
              Modifier
            </ButtonClic>
          }
            </div>

    </ContainerCardJeuxMois>
  );
};

export default CardJeuMois;
