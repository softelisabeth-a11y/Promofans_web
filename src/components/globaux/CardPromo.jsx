import React, {useLayoutEffect, useState} from 'react'
import { ContainerCardPromo } from './StyleGlobaux'
import { Image } from 'react-bootstrap'
import promo1 from '../../assets/components/promo1.png'
import bloquerIcon from '../../assets/components/bloquerIcon.png'
import deleteIcon from '../../assets/components/deleteIcon.png'
import desactPromo from '../../assets/components/desactPromo.png'
import { ButtonClic } from './StyleGlobaux'
import { ContainairImageBg } from './StyleGlobaux'
import { linkImg, routeUpdatePromo, routeDeletePromo, UpdateFunction, getIdFunction, routeListe_participants, route_choix_gagnant_promo, createFunction } from '../mesFonction/Function'
import { useNavigate } from "react-router-dom";
import { AiFillUnlock } from "react-icons/ai";
import { ModalBodyContainer } from "../../pages/jeuMois/jeuMoisStyle";
import CustumModal from "../modal/Modal";
import moment from "moment";
import LoaderSpecial from '../loader/LoaderSpecial'

const CardPromo = ({data, id, getInfoUser, gestEtat, startUp, reloader}) => {

  const navigate = useNavigate();

  const per = ((data.prix-data.pp)/data.prix)*100;
  let  tauxReductionArrondi =per.toFixed(1);

  const [compteur, setCompteur] = useState(false);
  const [lancement, setLancement] = useState();
  const [participants, setParticipants] = useState([]);

  const [listeGgt, setListeGgt] = useState([]);

  const updateDeclenche = (route, id, id_tp_promo)=>{

    const dateActuelle = new Date();
    let endDate

    if(id_tp_promo == 1){
       endDate = moment().add(1, "days").format("DD/MM/YYYY HH:mm:ss");
       dateActuelle.setDate(dateActuelle.getDate() + 7);
    }else{
      endDate = moment().add(7, "days").format("DD/MM/YYYY HH:mm:ss");
      dateActuelle.setDate(dateActuelle.getDate() + 1);
    }
      data ={
           etat_promo : true,
           date_deb: new Date().toISOString().slice(0, 19).replace('T', ' '),
           date_fin: dateActuelle.toISOString().slice(0, 19).replace('T', ' ')
      }
      const formData = new FormData();
      formData.append("insert", JSON.stringify(data));
      UpdateFunction(route, id, formData)
      .then((us) => {
  
  
      })
      .catch((error) => {
        console.log("error", error)
      
        reloader()
      });

    }




  const affDat = (dat)=>{

    // Convertir la chaîne de date en objet Date
    const dateObject = new Date(dat);
    
    // Extraire les composantes de date
    const day = dateObject.getDate(); // Jour (1-31)
    const month = dateObject.getMonth() + 1; // Mois (0-11, donc +1 pour être dans le bon mois)
    const year = dateObject.getFullYear(); // Année (ex. 2023)
    
    // Extraire les composantes de l'heure
    const hours = dateObject.getHours(); // Heures (0-23)
    const minutes = dateObject.getMinutes(); // Minutes (0-59)
    const seconds = dateObject.getSeconds(); // Secondes (0-59)
    
    // Formater la date et l'heure comme souhaité
    const formattedDate = `${day}-${month}-${year}`;
    const formattedTime = `${hours}:${minutes}:${seconds}`;
    
    // Afficher le résultat
     return `${formattedDate}`+" "+`à ${formattedTime}`
   
    
    }

    const tirageGagnant =(route, nombre, users)=>{

      const data = {
                      nombre, 
                      users
                    }
              alert(1)     
              console.log("data", data) 
    createFunction(route, data)
    .then((us) => { 
      reloader()
      })
      .catch((error) => {
        console.log("error", error) 
        reloader() 
      });
    
    
   }
    

  useLayoutEffect(() => {
     
    getIdFunction(routeListe_participants, data.id_promo)
    .then((us) => {
        let cmpt = 0 
        const tab = []

      if (us.length > 0) {
                    
                     setLancement(1)
                     us.map((item)=>{
                      cmpt ++
                      tab.push({ 
                        id_promo : item.id_promo, 
                        // gain : item.Promotion.gain /item.Promotion.nbre_gagnant,
                        titre: item.Promotion.titre,
                        id_user : item.User.id_user,
                        email : item.User.email,
                        solde : item.User.solde,
                      }) 
                    if(cmpt == us.length){
                      setParticipants(tab)
                    }
                  })
                  
        
          
      } else {
        setLancement(0)
        
      }
     })
  .catch((error) => {

    console.log(error)
  });

//  console.log("participants", participants)


 
    
    // Fonction pour mettre à jour le décompte chaque seconde
    function mettreAJourDecompte() {
      // Date de fin
    const dateFin = new Date(data.date_fin); // Remplacez par votre date de fin
      const maintenant = new Date();
      const differenceEnMillisecondes = dateFin - maintenant;
     
      if (differenceEnMillisecondes <= 0) {
        // La date de fin est atteinte, faites quelque chose ici
        clearInterval(interval); // Arrêtez de mettre à jour le décompte
        setCompteur(true)
      } else {
        const differenceEnHeures = differenceEnMillisecondes / (1000 * 60 * 60);
    const jours = Math.floor(differenceEnHeures / 24);
    const heures = Math.floor(differenceEnHeures % 24);
    const minutes = Math.floor((differenceEnMillisecondes % (1000 * 60 * 60)) / (1000 * 60));
    const secondes = Math.floor((differenceEnMillisecondes % (1000 * 60)) / 1000);

    
      setCompteur(`${jours} Jrs: ${heures} Hrs: ${minutes} Min: ${secondes} sec`);
      }
    }
    
    // Appelez la fonction chaque seconde
    const interval = setInterval(mettreAJourDecompte, 1000);
    
    
      }, []);
    
  return  (
    <ContainerCardPromo>
      <div className='container_option'>
        
        <span
          className='titrepromo'
          style={{cursor: 'pointer', textDecoration : "underline", textDecorationColor: "#542daf"}}
          onClick={() => getInfoUser(data.User)}
        >
          Pseudo : { data.User.pseudo}
        </span>
      
        <div className='bloq_del'>

          {
            data.statut == false ?    

            <div className='smal_container' style={{cursor: 'pointer', textDecoration : "underline", textDecorationColor: "#542daf"}} onClick={()=>gestEtat( "bloq",routeUpdatePromo, data.id_promo)}>
              <Image src={bloquerIcon} />
              <span className='text_bloquer'>BLOQUER</span>
            </div> 
            :
            <div className='smal_container' style={{cursor: 'pointer', textDecoration : "underline", textDecorationColor: "#542daf"}} onClick={()=>gestEtat( "debloq", routeUpdatePromo, data.id_promo)}>
              <AiFillUnlock size={15} color='#542daf'/>
              <span className='text_bloquer'>DEBLOQUER</span>
            </div> 
          }

          <div className='smal_container' style={{cursor: 'pointer', textDecoration : "underline",  textDecorationColor: "#cf180b"}}  onClick={()=>gestEtat("del", routeDeletePromo, data.id_promo)}>
            <Image src={deleteIcon} />
            <span className='text_delete'>SUPPRIMER</span>
          </div> 

        </div>
      </div>
      
      {/* linkImg+data.img */}
      <ContainairImageBg imgurl={linkImg+data.img}>

        {
          id == 3 ? <Image src={desactPromo}/> : ""
        }
        
      </ContainairImageBg>


      <div className='container_info'>
        <div className='smal_container'>
          <span className='blue_prix'>{data.pp} €   <span style={{padding :5}}> - </span>  </span>
          <span className='black_prix' style={{color: "black", textDecoration :"line-through"}}> {data.prix} €</span> 
        </div> 
        <span className='pourcentage'>
          {tauxReductionArrondi} % de réduction
        </span>
      </div>

      <div className="container_desc" style={{color:"#37a88a"}}>
        <span>Titre : {data.titre.toLowerCase()}</span>
        <span>Stock : {data.limit}</span>
      </div>

      <div className='container_desc'>
        <span> {data.desc_promo}.</span>
      </div>
        
      {
      data.etat_promo == false ? 
      
      // <div className="container_compteur">
      // Non lancée
      // </div>
      <ButtonClic bg="#5455FE" outlinePromo
        onClick={()=>{updateDeclenche(routeUpdatePromo, data.id_promo, data.id_tp_promo)}}
      >
        lancer promotion
      </ButtonClic>
      :
      <>
        {
        compteur == true ?
        
        <>
          {
          lancement == 1 ?
          <ButtonClic bg="#5455FE" outlinePromo
            onClick={() => navigate(`/jeuMois/listeGagnantPromo/${data.id_promo}`)}
          >
            Voir la liste des participants
          </ButtonClic> 
          :
          <div className="container_compteur">
            Pas de participants
          </div>
          }       
        </>
        :
        // <ButtonClic bg="#5455FE" outlinePromo></ButtonClic>
        <div className="container_compteur">
          Fin dans: {compteur}
        </div>
        }
      </>
      }

      <div className='container_pro'>

        {
          data.date_deb != null && 
          <>
            <span>A débuté le : {affDat(data.date_deb)}</span>
            <span>Prend fin le : {affDat(data.date_fin)}</span>
          </>
        }
        
        {
          data.etat_promo == false &&

          <ButtonClic
            bg="#00972F"
            width="40%"
            onClick={() => startUp(data.id_promo)}
          >
            Modifier
          </ButtonClic>
        }

      </div>
    </ContainerCardPromo>
  )
}

export default CardPromo
