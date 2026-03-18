import React, { useState, useEffect } from "react";
import {
  ContainerListeJeuMois,
  UploaderCustum,
  PreviewImage,
  ModalBodyContainer,
} from "./jeuMoisStyle";
import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import confirmAjout from "../../assets/components/confirmAjout.png";
import retourDelete from "../../assets/components/retourDelete.png";
import { Uploader, Message, Loader, useToaster } from "rsuite";
import {
  Input,
  Textearea,
  SelectInput,
  Option,
  ButtonClic,
  Image,
} from "../../components/globaux/StyleGlobaux";
import { SearchBarJeu } from "../../components/globaux/SearchBar";
import CardJeuMois from "../../components/globaux/CardJeuMois";
import { useNavigate, useParams } from "react-router-dom";
import { CRUD } from "../../components/mesFonction/GeneralesMethodes";
import LoaderSpecial from "../../components/loader/LoaderSpecial";
import { toast } from "react-toastify";
import CustumModal from "../../components/modal/Modal";
import { getFunction, createFunction, routeGetUsers, getIdFunction, routeGetOneJeuMois, routeUpdateJeuMois, UpdateFunction, linkImg} from "../../components/mesFonction/Function";
import { UploadIcon } from "../../assets/components/ImageSVG";
import { UploadeComponent } from "./jeuMoisStyle";

const ListeJeuMois = () => {
  // compte/compte/selection-gagnants/:id

  const [file, setFile] = useState(null);
  const [file2, setFile2] = useState(null);
  const [chg, setChg] = useState(false);

  const fileInputRef = React.createRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFile(file);
  
    }
  };
  const handleChooseFile = () => {
    fileInputRef.current.click();
  };

  const [users, setUsers] = useState([]);
  //modal restaurant
  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = (op) => {
    setShowModal(true);
    handleCloseModalConfi();
    if (op == 0) {
      setOp(0)
    }else{
      setOp(1)
    }
  };

  //modal lancement
  const [showLance, setShowLance] = useState(false);
  const handleCloseLance = () => setShowLance(false);
  const handleShowLance = () => setShowLance(true);

  //modal lancement
  const [showTirage, setShowTirage] = useState(false);
  const handleCloseTirage = () => setShowTirage(false);
  const handleShowTirage = () => setShowTirage(true);
  //modal restaurant
  const [showModalConfi, setShowModalConfi] = useState(false);
  const handleCloseModalConfi = () => setShowModalConfi(false);
  const handleShowModalConfi = () => setShowModalConfi(true);

  //modal confirm sup
  const [showModalSup, setShowModalSup] = useState(false);
  const handleCloseModalSup = () => setShowModalSup(false);
  const handleShowModalSup = () => setShowModalSup(true);

  //modal retour sup
  const [showModalRSup, setShowModalRSup] = useState(false);
  const handleCloseModalRSup = () => setShowModalRSup(false);
  const handleShowModalRSup = () => setShowModalRSup(true);

  //modal confirm Blocage
  const [showModalBlocage, setShowModalBlocage] = useState(false);
  const handleCloseModalBlocage = () => setShowModalBlocage(false);
  const handleShowModalBlocage = () => setShowModalBlocage(true);

  //modal retour Blocage
  const [showModalRBlocage, setShowModalRBlocage] = useState(false);
  const handleCloseModalRBlocage = () => setShowModalRBlocage(false);
  const handleShowModalRBlocage = () => setShowModalRBlocage(true);

 
  const navigate = useNavigate();
  const { id } = useParams();
  // state choix tirage 

  const [routeT, setRouteT] = useState("");
  const [nombreT, setNombreT] = useState("");
  const [titreT, setTitreT] = useState("");
  const [gainT, setGainT] = useState("");
  const [id_jeuT, setId_jeuT] = useState("");
  const [globalT, setGlobalT] = useState("");

  // les lien
  const lienLancementJeu = "promofans/lancer_jeu";
  const lienSuppressionJeu = "promofans/suppression_jeu";
  const lienAjoutJeu = "promofans/jeux";

  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(true);


  const [mesJeux, setMesJeux] = useState([]);
  const [idJeu, setIdJeu] = useState("");
  const [statutJeu, setStatutJeu] = useState(false);
  const [etatJeu, setEtatJeu] = useState(false);
  const [trier, setTrier] = useState(false);
  const [changeDonne, setChangeDonne] = useState(false);
  const [search, setSearch] = useState("");
  const [changeurTitrePage, setChangeurTitrePage] = useState("");
  const [op, setOp] = useState(0)
  const [idUpJeu, setIdUpJeu] = useState("")

  const data_jeu = {
    titre :"",
    gain: "",
    desc_jeu: "",
    nbre_gagnant: "",
    etat_jeu: false,
    statut: false,
  };
  const [infoJeu, setInfoJeu] = useState(data_jeu);

 
  //recuperation id jeu
  const getIdJeu = (id) => {
    setIdJeu(id);
    handleShowModalSup();
  };

  //recuperation statut jeu
  const getStatutJeu = (identifiant, statut) => {
    setIdJeu(identifiant);
    setStatutJeu(statut);
    handleShowModalBlocage();
  };

  //recuperation etat jeu
  const getEtatJeu = (id, etatJeu) => {
    setIdJeu(id);
    setEtatJeu(etatJeu);
    handleShowLance();
  };
  //fonction d'ajout de jeu
  const addJeu = (donnee, lienAjoutJeu) => {

    const vide = donnee.titre !="" &&
                donnee.gain!="" &&
                donnee.desc_jeu !="" &&
                donnee.nbre_gagnant !="" 
    

    if (vide) {

      if (donnee.gain > 0 && donnee.nbre_gagnant) {

        const formData = new FormData();

        formData.append("image", file);
        formData.append("insert", JSON.stringify(donnee));

        setLoading(true);

        //  for (const [clé, valeur] of formData) {
        //                             console.log(`Clé : ${clé}, Valeur : ${valeur}`);
        //                         }

        handleCloseModal();
        CRUD.AjoutAll(formData, lienAjoutJeu)
          .then((retour) => {
          
            handleShowModalConfi();
            setLoading(false);
            setInfoJeu(data_jeu);
            setFile(null)
            setReloading(!reloading)
          })
          .catch((error) => {
          
            console.log("error", error)
            toast.error(error, {
              position: toast.POSITION.TOP_RIGHT,
            });
            setLoading(false);
            handleClose();
          });
    

      } else {
        toast.error("Les nombres doivent pas être inférieurs à zéro", {
          position: toast.POSITION.TOP_RIGHT,
        });
        // handleCloseModal()
      }

     
    } else {
      toast.error("Tous les champs sont obligatoires", {
        position: toast.POSITION.TOP_RIGHT,
      });
      // handleCloseModal()
    }


  };

  //fonction de blocage de jeu
  const modificationStatutJeu = () => {
    setLoading(true);
    CRUD.UpdateStatutJeu(idJeu, statutJeu)
      .then((data) => {
        handleCloseModalBlocage();
        handleShowModalRBlocage();
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
      });
  };

  const lancement = () => {
    setLoading(true);
    CRUD.LancerJeu(idJeu, etatJeu, lienLancementJeu)
      .then((jeu) => {
        toast.success(jeu.message, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
        handleCloseLance();
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });
  };

  //fonction de supression de jeu
  const supprimerJeu = () => {
    setLoading(true);
    CRUD.DeleteAll(idJeu, lienSuppressionJeu)
      .then((jeu) => {
        handleCloseModalSup();
        handleShowModalRSup();
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });
  };

  //filtrage
  const filtreurJeuxMensuel = (val) => {
    // selectSearch(val);
    setSearch(val);
    setChangeDonne(true);
    let filtrage = [];
    if (val === "Tous") {
      setTrier(mesJeux);
    } else if(val == "") {
      setTrier(mesJeux);
    }else{
      filtrage = mesJeux.filter(
        (jeu) =>
          jeu.TypeTirage.lib_tp_tirage === val ||
          jeu.desc_jeu.toLowerCase().includes(search.toLowerCase()) ||
          jeu.titre.toLowerCase().includes(search.toLowerCase())
      );
      setTrier(filtrage);
    }
  };

  const choiTirage = (route, nombre,titre, gain, id_jeu)=>{
        setRouteT(route)
        setNombreT(nombre)
        setTitreT(titre)
        setGainT(gain)
        setId_jeuT(id_jeu)
        setGlobalT({
          route, 
          nombre,
          titre, 
          gain, 
          id_jeu
        })
  
    handleShowTirage()
  }

  const tirageGagnant = (route, nombre,titre, gain, id_jeu)=>{

    const resul = users.map((item)=>{
      return {
             id_jeu , 
             titre,
             id_user : item.id_user,
             email : item.email,
             gain 
          }
    })
    

    const data = {
                    nombre, 
                    users :resul
                  }

        
  createFunction(route, data)
  .then((us) => { 

    // reloadListe(idReload, routeListePromo)
    setLoading(!loading)
    })
    .catch((error) => {
    
      console.log("error", error) 
    });
  
 }

 const startUp = (id)=>{

  setOp(1)
  setIdUpJeu(id)
      getIdFunction(routeGetOneJeuMois, id)
      .then((us) => {
       
        const data_jeu = {
          titre :us.titre,
          gain: us.gain,
          desc_jeu: us.desc_jeu,
          nbre_gagnant: us.nbre_gagnant,
        };
        setChg(true)
        setFile2(us.img)
        setInfoJeu(data_jeu)
        handleShowModal(1)
      
      })
      .catch((error) => {
        console.log("error", error)
      });
    }

const UpdateJeu = (route, id_jeu, infoJeu)=>{

  const vide = infoJeu.titre !="" &&
  infoJeu.gain!="" &&
  infoJeu.desc_jeu !="" &&
  infoJeu.nbre_gagnant !="" 

if (vide) {

  if (infoJeu.gain > 0 && infoJeu.nbre_gagnant) {

    const formData = new FormData();

    if(file)formData.append("image", file);
    formData.append("insert", JSON.stringify(infoJeu));


    UpdateFunction(route, id_jeu, formData)
    .then((us) => {
      setOp(0)
      handleCloseModal()
      setLoading(false);
      toast.success("Jeu modifié avec succès", {
        position: toast.POSITION.TOP_RIGHT,
      });
       setInfoJeu(data_jeu)
       setReloading(!reloading)
       setFile(null)
      
    })
    .catch((error) => {
      setOp(0)
      console.log("error", error)
      toast.error(error, {
        position: toast.POSITION.TOP_RIGHT,
      });
      setLoading(false);
      setInfoJeu(data_jeu)
    });

  } else {
    toast.error("Les nombres doivent pas être inférieurs à zéro", {
      position: toast.POSITION.TOP_RIGHT,
    });
    // handleCloseModal()
  }

} else {
toast.error("Tous les champs sont obligatoires", {
position: toast.POSITION.TOP_RIGHT,
});
// handleCloseModal()
}

}

 useEffect(() => {

  getFunction(routeGetUsers)
  .then((us) => {
  
    setUsers(us)

    // if (users.length> 0) {
    //   tirageGagnant(routeTirageJeu, nbre_gagnant, users)
    // }
  })
  .catch((error) => {
    
    console.log(error)
  });

  // Fonction de récupération de jeu
  const fetchJeux = async () => {
    try {
      const data = await CRUD.AllJeu();
      let filteredJeux = [];

      switch (parseInt(id)) {
        case 1:
       
          filteredJeux = data.filter((jeu) => jeu.etat_jeu === true && jeu.statut == false && new Date(jeu.date_fin) - new Date() > 0);
          setChangeurTitrePage("Jeux lancés");
          break;
        case 2:
          filteredJeux = data.filter((jeu) => jeu.etat_jeu === false && jeu.statut == false );
          setChangeurTitrePage("Jeux non lancés");
          break;
        case 3:
          filteredJeux = data.filter((jeu) => jeu.statut === true);
         ;
          break;
        default:
          setChangeurTitrePage("Jeux terminés")
         
          let cmpt = 0
    
          data.map((item)=>{
            cmpt ++
            const dateFin = new Date(item.date_fin); 
          const maintenant = new Date();
          const diff = dateFin - maintenant;
          if (diff <= 0 && item.etat_jeu) {
            filteredJeux.push(item)
               if (cmpt == data.length) {
                setMesJeux(filteredJeux)
                
               } 
          } else {
            if (cmpt == data.length) {
              setMesJeux(filteredJeux)
           } 
          }
  
          })
      }

      setMesJeux(filteredJeux);
    } catch (error) {
      toast.error(error, {
        position: toast.POSITION.TOP_RIGHT,
      });
    } finally {
      setLoading(false);
    }
  };

  fetchJeux();
}, [id, loading, reloading]);


  return (
    <ContainerListeJeuMois>
      <HeaderResponsive />
      <div className="container_nav_vertical">
        <NavBarHorizontal />
      </div>

      <div className="container_nav_horizontal">
        <NavBarVertical titre="Jeu mensuel"/>

        <div className="components_container">
       
          <SearchBarJeu
            titleBtn="Ajouter Un Nouveau Jeu"
            onClick={() => navigate("/jeuMois")}
            onClick1={() => {
              handleShowModal(0);
            }}
            id={id}
            onChange={(e) => filtreurJeuxMensuel(e.target.value)}
            value={search}
            value1={search}
            // onChange1={(e) => filtreurJeuxMensuel(e.target.value)}
          />
          {
            id ==  4 &&
             
            <div style={{width : '100%', display: 'flex', justifyContent : 'flex-end', marginTop :15, paddingRight : 60}}>
          <ButtonClic
                      bg="#5455FE"
                      onClick={() => navigate(`/tout-les-gagnants-jeux`)}
                    >
                      Voir la liste tout les gagnants
                    </ButtonClic>
          </div>}
           

          <div className="container_body">
            <p className="titre">{changeurTitrePage}</p>
            <div className="container_card">
              {loading ? (
                <LoaderSpecial />
              ) : changeDonne ? (
                trier.map((jeu) => (
                  <CardJeuMois
                  key={jeu.id_jeu}
                    leJeu={jeu}
                    onClick={() => getIdJeu(jeu.id_jeu)}
                    onClick1={() => getStatutJeu(jeu.id_jeu, !jeu.statut)}
                    onClick2={() => getEtatJeu(jeu.id_jeu, !jeu.etat_jeu)}
                    choiTirage={choiTirage}
                    startUp={startUp}

                  />
                ))
              ) : (
                mesJeux.map((jeu) => (
                  <CardJeuMois
                  key={jeu.id_jeu}
                    leJeu={jeu}
                    onClick={() => getIdJeu(jeu.id_jeu)}
                    onClickStatut={() => getStatutJeu(jeu.id_jeu, !jeu.statut)}
                    onClickLancement={() =>
                      getEtatJeu(jeu.id_jeu, !jeu.etat_jeu) }
                      choiTirage={choiTirage}
                    startUp={startUp}
                    
                  />
                ))
              )}{" "}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation ajout jeu
       */}
      <CustumModal
        title={op == 1 ? "MODIFIER UN JEU" : "AJOUTER UN NOUVEAU JEU"}
        show={showModal}
        handleClose={handleCloseModal}
      >
{
  op == 1 ?
<ModalBodyContainer>

<PreviewImage
         
         onClick={handleChooseFile}
       >
         <input
           type="file"
           accept="image/*"
           ref={fileInputRef}
           style={{ display: 'none' }}
           onChange={handleFileChange}
         />
         {file ? (
           <div>
            
             <img src={URL.createObjectURL(file)} alt="Prévisualisation" style={{ width :395, height :230 }} />
           </div>
         ) : (
          <img src={linkImg+file2} alt="Prévisualisation" style={{ width :395, height :230 }} />
         )}
       </PreviewImage>

  <p style={{width:'82%', marginTop : 30}}>Titre</p>
<Input
    placeholder="Titre"
    width="85%"
    height="48px"
    type="text"
    min={1}
    value={infoJeu.titre}
    onChange={(e) => setInfoJeu({ ...infoJeu, titre: e.target.value })}
  />

  <p style={{width:'82%'}}>Gain</p>
  <Input
    placeholder="Gain"
    width="85%"
    height="48px"
    type="number"
    min={1}
    value={infoJeu.gain}
    onChange={(e) => setInfoJeu({ ...infoJeu, gain: e.target.value })}
  />

  <p style={{width:'82%'}}>Nombre de gagnants</p>
  <Input
    placeholder="Nombre de gagnants"
    width="85%"
    height="48px"
    type="number"
    min={1}
    value={infoJeu.nbre_gagnant}
    onChange={(e) =>
      setInfoJeu({ ...infoJeu, nbre_gagnant: e.target.value })
    }
  />

  <p style={{width:'82%'}}>Description</p>
  <Textearea
    placeholder="Description"
    width="85%"
    height="108px"
    value={infoJeu.desc_jeu}
    onChange={(e) =>
      setInfoJeu({ ...infoJeu, desc_jeu: e.target.value })
    }
  ></Textearea>

  {/* <div className='container_button'> */}
  <ButtonClic
    bg="#5455FE"
    width="80%"
    onClick={() => UpdateJeu(routeUpdateJeuMois, idUpJeu, infoJeu)}
  >
    Valider
  </ButtonClic>
  {/* </div> */}
</ModalBodyContainer>
  :
<ModalBodyContainer>
        <PreviewImage
         
          onClick={handleChooseFile}
        >
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          {file ? (
            <div>
             
              <img src={URL.createObjectURL(file)} alt="Prévisualisation" style={{ width :390, height :230 }} />
            </div>
          ) : (
            <UploadIcon/>
          )}
        </PreviewImage>

  <p style={{width:'82%', marginTop : 30}}>Titre</p>
<Input
    placeholder="Titre"
    width="85%"
    height="48px"
    type="text"
    min={1}
    value={infoJeu.titre}
    onChange={(e) => setInfoJeu({ ...infoJeu, titre: e.target.value })}
  />

  <p style={{width:'82%'}}>Gain</p>
  <Input
    placeholder="Gain"
    width="85%"
    height="48px"
    type="number"
    min={1}
    value={infoJeu.gain}
    onChange={(e) => setInfoJeu({ ...infoJeu, gain: e.target.value })}
  />

  <p style={{width:'82%'}}>Nombre de gagnants</p>
  <Input
    placeholder="Nombre de gagnants"
    width="85%"
    height="48px"
    type="number"
    min={1}
    value={infoJeu.nbre_gagnant}
    onChange={(e) =>
      setInfoJeu({ ...infoJeu, nbre_gagnant: e.target.value })
    }
  />

  <p style={{width:'82%'}}>Descrption</p>
  <Textearea
    placeholder="Description"
    width="85%"
    height="108px"
    value={infoJeu.desc_jeu}
    onChange={(e) =>
      setInfoJeu({ ...infoJeu, desc_jeu: e.target.value })
    }
  ></Textearea>

  {/* <div className='container_button'> */}
  <ButtonClic
    bg="#5455FE"
    width="80%"
    onClick={() => addJeu(infoJeu, lienAjoutJeu)}
  >
    Valider
  </ButtonClic>
  {/* </div> */}
</ModalBodyContainer>

}
        
      </CustumModal>

      {/* Confirmation ajout jeu
       */}
      <CustumModal
        headColor={"#F05801"}
        title="LE NOUVEAU JEU
A BIEN ÉTÉ AJOUTÉ"
        show={showModalConfi}
        handleClose={handleCloseModalConfi}
      >
        <ModalBodyContainer>
          <Image src={confirmAjout} />

          <div className="container_button">
            <ButtonClic outline width="40%" onClick={() => handleShowModal()}>
              Créer Un Nouveau
            </ButtonClic>
            <ButtonClic
              bg="#5455FE"
              width="40%"
              onClick={() => handleCloseModalConfi()}
            >
              Fermer
            </ButtonClic>
          </div>
        </ModalBodyContainer>
      </CustumModal>

      {/* suppression modal  */}
      <CustumModal
        title=" Êtes Vous Sûr de Vouloir Supprimer 
ce jeu"
        show={showModalSup}
        handleClose={handleCloseModalSup}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic
              outline
              width="40%"
              onClick={() => handleCloseModalSup()}
            >
              Annuler
            </ButtonClic>
            <ButtonClic bg="#5455FE" width="40%" onClick={() => supprimerJeu()}>
              Valider
            </ButtonClic>
          </div>
        </ModalBodyContainer>

        {/* modal retour suppression  */}
      </CustumModal>
      <CustumModal
        title="LE JEU
A BIEN ÉTÉ SUPPRIMÉ"
        show={showModalRSup}
        handleClose={handleCloseModalRSup}
      >
        <ModalBodyContainer>
          <Image src={retourDelete} />

          <div style={{ padding: 10, width: "90%" }}></div>
          <ButtonClic
            bg="#5455FE"
            width="40%"
            onClick={() => handleCloseModalRSup()}
          >
            Fermer
          </ButtonClic>
        </ModalBodyContainer>
      </CustumModal>

      {/* blocage modal  */}
      <CustumModal
        title={
          !statutJeu
            ? "Êtes Vous Sûr de Vouloir débloquer ce jeu?"
            : "Êtes Vous Sûr de Vouloir bloquer ce jeu?"
        }
        show={showModalBlocage}
        handleClose={handleCloseModalBlocage}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic
              outline
              width="40%"
              onClick={() => handleCloseModalBlocage()}
            >
              Annuler
            </ButtonClic>
            <ButtonClic
              bg="#5455FE"
              width="40%"
              onClick={() => modificationStatutJeu()}
            >
              Valider
            </ButtonClic>
          </div>
        </ModalBodyContainer>

        {/* modal retour suppression  */}
      </CustumModal>

      {/*modal retour blocage */}
      <CustumModal
        title={
          !statutJeu
            ? "LE JEU A BIEN ÉTÉ DEBLOQUÉ"
            : " LE JEU A BIEN ÉTÉ BLOQUÉ"
        }
        show={showModalRBlocage}
        handleClose={handleCloseModalRBlocage}
      >
        <ModalBodyContainer>
          <Image src={retourDelete} />

          <div style={{ padding: 10, width: "90%" }}></div>
          <ButtonClic
            bg="#5455FE"
            width="40%"
            onClick={() => handleCloseModalRBlocage()}
          >
            Fermer
          </ButtonClic>
        </ModalBodyContainer>
      </CustumModal>

      {/* lancement modal  */}
      <CustumModal
        title="Êtes Vous sûr de vouloir lancer ce jeu"
        show={showLance}
        handleClose={handleCloseLance}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic outline width="40%" onClick={() => handleCloseLance()}>
              Annuler
            </ButtonClic>
            <ButtonClic bg="#5455FE" width="40%" onClick={() => lancement()}>
              Valider
            </ButtonClic>
          </div>
        </ModalBodyContainer>

        {/* modal retour suppression  */}
      </CustumModal>
      {/* lancement modal  */}
      <CustumModal
        title="Êtes Vous sûr de vouloir lancer ce jeu"
        show={showLance}
        handleClose={handleCloseLance}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic outline width="40%" onClick={() => handleCloseLance()}>
              Annuler
            </ButtonClic>
            <ButtonClic bg="#5455FE" width="40%" onClick={() => lancement()}>
              Valider
            </ButtonClic>
          </div>
        </ModalBodyContainer>

      
      </CustumModal>
       {/* modal choix tirage  */}
      <CustumModal
        title="Quel mode de tirage souhaitez-vous"
        show={showTirage}
        handleClose={handleCloseTirage}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic outline width="40%" onClick={()=>navigate(`/selection-gagnants/${id_jeuT}`)}>
              Manuel
            </ButtonClic>
            <ButtonClic bg="#5455FE" width="40%" onClick={() => tirageGagnant (routeT, nombreT,titreT, gainT, id_jeuT)}>
              Automatique   
            </ButtonClic>
          </div>
        </ModalBodyContainer>

      </CustumModal>
    </ContainerListeJeuMois>
  );
};

export default ListeJeuMois;
