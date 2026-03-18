//Composant
import { ContainerGeneralTab, UploaderCustum, PreviewImage } from "./TableauStyle";
import CustumModal from "../modal/Modal";
import "bootstrap/dist/css/bootstrap.min.css";
import { ModalBodyContainer } from "../../pages/jeuMois/jeuMoisStyle";
import { ButtonClic, Input } from "../../components/globaux/StyleGlobaux";

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import LoaderSp from "../loader/LoaderSpecial";

//Composant react-bootstrap
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import React, { useState, useEffect } from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { BiEdit } from "react-icons/bi";
import { FiEye } from "react-icons/fi";
import axios from "axios";
import { useParams } from "react-router-dom";

//Composant primereact
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import { SearchInput } from "../../components/globaux/StyleGlobaux";
import searchIcon from "../../assets/components/searchIcon.png";
import { Image } from "../../components/globaux/StyleGlobaux";
import Card from 'react-bootstrap/Card';
import { linkImg } from "../mesFonction/Function";
import { UploadIcon } from "../../assets/components/ImageSVG";
import {  Loader, useToaster } from 'rsuite';
import { verifyUsers, createUser, getIdFunction, routeGetOneUser, UpdateFunction, routeUpdateUser } from "../mesFonction/Function";




// Images et icons
import {
  IconList,
  IconGrid,
  Recherche,
  Upd,
  Delet,
  Inact,
} from "../../assets/imgConnexion/iconSvg";

import { toast } from "react-toastify";
import { CRUD } from "../mesFonction/GeneralesMethodes";

export default function Tableau() {
  const { id } = useParams();

  const [file, setFile] = useState(null);
  const [file2, setFile2] = useState(null);
 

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


  // Uploader
  const toaster = useToaster();
  const [uploading, setUploading] = React.useState(false);
  const [uploading2, setUploading2] = React.useState(false);
  const [fileInfo, setFileInfo] = React.useState(null);
  const [fileInfo2, setFileInfo2] = React.useState(null);
  const [img, setImg] = useState(null);
  function previewFile(file, callback) {
    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result);
    };
    reader.readAsDataURL(file);
  }

  const [mesUser, setMesUser] = useState([]);
  const [recupEtatUser, setRecupEtatUser] = useState(true);
  const [actualiser, setActualiser] = useState(true);
  const [userPourChacCompte, setUserPourChacCompte] = useState([]);
  const [idUser, setIdUser] = useState(0);
  const [etatActuel, setEtatActuel] = useState(true);

  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(true);
  const [datafiltre, setDatFiltre] = useState([]);
  const [filtre, setFiltre] = useState("");


  const [idTypc, setIdTypc] = useState("")

  let initial = {
    pseudo : "",
    email : "",
    tel : "",
    pwd :"",
    adresse: "",
    id_typC: id,
    id_py : "1"
  }
  const [insert, setInsert] = useState(initial)
  const [insertUp, setInsertUp] = useState({})
  const [cntrlmp_user, setCntrlmp_user] = useState("")
  const [op, setOp] = useState(0)

 

  // chargement info 
  const [infoUser, setInfoUser] = useState({});

  const [showCompteUser, setShowCompteUser] = useState(false);
  const handleCloseCompteUser = () => setShowCompteUser(false);
  const handleShowCompteUser = () => setShowCompteUser(true);

  const [showDeleteUser, setShowDeleteUser] = useState(false);
  const handleCloseDeleteUser = () => setShowDeleteUser(false);
  const handleShowDeleteUser = () => setShowDeleteUser(true);


  const [see, setSee] = useState(false);
  const handleCloseSee = () => setSee(false);
  const handleShowSee = () => setSee(true);

  // ajout user
  const [ajtUserMo, setAjtUserMo] = useState(false);
  const handleCloseAjt = () => setAjtUserMo(false);
  const handleShowAjt = (op) => {
                                setAjtUserMo(true)
                               if(op == 0) setOp(0)
                               }


  //State et fonction du modal d'activation ou de desactivation de compte

  const modification = (id, etat) => {
    setLoading(true);
    CRUD.UpdateEtatUser(idUser, etatActuel)
      .then((data) => {
        toast.success(data, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setActualiser(!actualiser);
        handleCloseCompteUser();
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setActualiser(!actualiser);
      });
  };
  const suppression = (id) => {
    setLoading(true);
    CRUD.DeleteUser(id)
      .then((data) => {
        toast.success(data, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setActualiser(!actualiser);
        handleCloseDeleteUser();
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setActualiser(!actualiser);
      });
  };

  const getNbreComptePart = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/compte_particulier")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };

  const getNbreCompteProf = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/compte_professionnel")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };

  const getNbreCompteInactif = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/compte_inactif_user")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };

  const getIdUser = (identifiant) => {
    setIdUser(identifiant);
    handleShowDeleteUser();
  };

  const getEtatUser = (identifiant, etat) => {
    setIdUser(identifiant);
    setEtatActuel(etat);
    handleShowCompteUser();
  };

  const toFiltre = (v)=>{
   setFiltre(v)
  if(v !=""){
    const objetsFiltres = userPourChacCompte.filter((objet) => {
      return objet.pseudo.toLowerCase().includes(v.toLowerCase());
    });
      setDatFiltre(objetsFiltres)

  }else{
    setDatFiltre(userPourChacCompte)
  }   
      
  }

  const changeInsert = (op, lib, val)=>{
         if(op == 0){

          if(lib == "pseudo"){
      
            const nouvelObjet = { ...insert, pseudo: val };
            // console.log(val);
          
            setInsert(nouvelObjet)
          
          }
          if(lib == "email"){
          
            const nouvelObjet = { ...insert, email: val };
            // console.log(val);
          
            setInsert(nouvelObjet)
          
          }
          
          if(lib == "tel"){
          
            const nouvelObjet = { ...insert, tel: val };
            // console.log(val);
          
            setInsert(nouvelObjet)
          
          }
          if(lib == "adresse"){
          
            const nouvelObjet = { ...insert, adresse: val };
            // console.log(val);
          
            setInsert(nouvelObjet)
          
          }
          if(lib == "pwd"){
          
            const nouvelObjet = { ...insert, pwd: val };
            // console.log(val);
          
            setInsert(nouvelObjet)
          
          }
          if(lib == "pwd2"){
          
            setCntrlmp_user(val)
          
          }
          if(lib == "id_typC"){
          
            const nouvelObjet = { ...insert, id_typC: val };
            // console.log(val);
          
            setInsert(nouvelObjet)
          
          }

         }else{

          if(lib == "pseudo"){
      
            const nouvelObjet = { ...insertUp, pseudo: val };
          
            setInsertUp(nouvelObjet)
          
          }
          if(lib == "email"){
          
            const nouvelObjet = { ...insertUp, email: val };
          
            setInsertUp(nouvelObjet)
          
          }
          
          if(lib == "tel"){
          
            const nouvelObjet = { ...insertUp, tel: val };
          
            setInsertUp(nouvelObjet)
          
          }
          if(lib == "adresse"){
          
            const nouvelObjet = { ...insertUp, adresse: val };
          
            setInsert(nouvelObjet)
          
          }
          if(lib == "pwd"){
          
            const nouvelObjet = { ...insertUp, pwd: val };
          
            setInsertUp(nouvelObjet)
          
          }

          if(lib == "solde"){
          
            const nouvelObjet = { ...insertUp, solde: val };
          
            setInsertUp(nouvelObjet)
          
          }
         

         }
   
    
      }
      

  const create = (op, insert, pwd2)=>{

    // console.log(insert, pwd2);

    setLoading(true)
  
    verifyUsers(insert, pwd2)
    .then((res)=>{
      if (res == "success") {
      
       
       if (op == 0) {
        
  //  formData.append("image", file);
  //   formData.append("insert", JSON.stringify(insert));
        createUser(insert)
        .then(result => {
          console.log(result)
          toast.success("Ulisateur ajouté avec success", {
            position: toast.POSITION.TOP_RIGHT,
          });
            setInsert(initial)
            setReloading(!reloading)
            setLoading(false)
            handleCloseAjt()
        })
        .catch(error => {
       
            // console.log("error", error)
            if (error.statusText && error.statusText == 'Bad Request'){
                toast.error('Cet Email est utilisé pour un autre compte déjà', {
                    position: toast.POSITION.TOP_RIGHT,
                });
            }else{
                toast.error('Une erreur est survenue lors de la création du compte', {
                    position: toast.POSITION.TOP_RIGHT,
                });
            }

          setLoading(false)
        });
       } else {

        const formData = new FormData();

        if(file )
        formData.append("image", file);
        formData.append("pseudo", insert.pseudo);
        formData.append("email", insert.email);
        formData.append("pwd", insert.pwd);
        formData.append("solde", insert.solde);
        formData.append("tel", insert.tel);
        formData.append("adresse", insert.adresse);

        // for (const [clé, valeur] of formData) {
        //     console.log(`Clé : ${clé}, Valeur : ${valeur}`);
        // }


        UpdateFunction(routeUpdateUser, insert.id, formData)
        .then((us) => {
          setOp(0)
          toast.success("Ulisateur modifier avec success", {
            position: toast.POSITION.TOP_RIGHT,
          });
           
            setReloading(!reloading)
            setLoading(false)
            handleCloseAjt()
        })
        .catch((error) => {
          setOp(0)
          toast.error(error, {
            position: toast.POSITION.TOP_RIGHT,
          });
          setLoading(false)
          handleCloseAjt()
        });

       
        
       }


      } else {
      setInsert(initial)
        toast.error(res, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false)

      }


    })
  }

  const getUserUp = (route, id)=>{

    setOp(1)
      getIdFunction(route, id)
    .then((us) => {
   
      const initUp = {
        id : us.id_user,
        img : us.img,
        pseudo : us.pseudo,
        email : us.email,
        pwd : us.pwd,
        solde : us.solde,
        tel : us.tel,
        adresse : us.adresse,
      }
      console.log("us", us)
      setFile2(us.img)
      setFileInfo(linkImg+us.img)
      setInsertUp(initUp)
      handleShowAjt(null)
    })
    .catch((error) => {
    
      console.log(error)
    });

    
  }

  useEffect(() => {
    if (id == 2) {
      setIdTypc(2)
      getNbreCompteProf()
        .then((r) => {

          const fil = r.filter((item)=>(item.pseudo != "AdminPromo"))
          setUserPourChacCompte(fil);
          setLoading(false);
          setDatFiltre(fil)
        })
        .catch((e) => {
          console.error(e);
          setLoading(false);
        });
    }
    if (id == 1) {
      setIdTypc(1)
      getNbreComptePart()
        .then((r) => {
          setUserPourChacCompte(r);
          setLoading(false);
          setDatFiltre(r)
        })
        .catch((e) => {
          console.error(e);
          setLoading(false);
        });
    }
    if (id == 3) {
      getNbreCompteInactif()
        .then((r) => {
          setUserPourChacCompte(r);
          setLoading(false);
          setDatFiltre(r)
        })
        .catch((e) => {
          console.error(e);
          setLoading(false);
        });
    }
  }, [actualiser, reloading]);

  const getInfoUser = (item)=>{
    setInfoUser(item)
    handleShowSee()
  }

  return (
    <ContainerGeneralTab>
     
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container fluid>
          {/* <Navbar.Brand href="#">Navbar scroll</Navbar.Brand> */}
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
             

              <div className="container_header">

              
              <div className="search_container" style={{}}>
              <Image src={searchIcon} width="25px" height="25px" />
        <SearchInput type="text" value={filtre} onChange={(v)=>toFiltre(v.target.value)} />
          </div>
          
          <ButtonClic
              bg="#5455FE"
              width="70%"
              onClick={() =>handleShowAjt(0)}
            >
             Ajouter utilisateur
            </ButtonClic>
          </div>
            </Nav>

            <Form className="d-flex">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginRight: "16px",
                  paddingBottom:"8px"
                }}
              >
                {/* <Form.Select>
                  <option>Choisi un compte</option>
                  <option>particulier</option>
                  <option>professionnel</option>
                </Form.Select> */}
              </div>
              {/* <div style={{marginBottom:"100px",border:"1px black solid"}}/> */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginRight: "16px",
                  paddingBottom:"8px"
                }}
              >
                {/* <Form.Select>
                  <option>Choisi un ordre de trie</option>
                  <option>A-Z</option>
                  <option>Z-A</option>
                </Form.Select> */}
              </div>
              {/* <IconList />
              <IconGrid /> */}
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Tableau */}
      {loading ? <LoaderSp />:<Table className="table-responsive">
        <thead>
          <tr>
            <th></th>
            <th>ID</th>
            <th>Pseudo</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Solde</th>
            <th>Type de compte</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {
         

          datafiltre.map((user, index) => {
            const { id_user, code, pseudo, email, tel, adresse, etat_cpt, TypeCompte, solde } = user;
            return (
              <tr key={index}>
                <td></td>
                <td>{code}</td>
                <td>{pseudo}</td>
                <td>{email}</td>
                <td>{tel}</td>
                {/* <td>{adresse}</td> */}
                <td>{solde}</td>
                <td>{TypeCompte.lib}</td>
                <td>
                  <div className="les_actions">
                  <span
                      // onClick={() => getIdUser(id_user)}
                      style={{ cursor: "pointer", padding :"0 5px" }}
                      onClick={() => getInfoUser(user)}
                    >
                      <FiEye size={20} color="#05CD99"/>
                    </span>
                    <span
                      onClick={() => getEtatUser(id_user, !etat_cpt)}
                      style={{ cursor: "pointer" }}
                    >
                      {etat_cpt ? (
                        <Inact />
                      ) : (
                        <BsCheckCircleFill
                          style={{
                            color: "green",
                            height: "18px",
                            width: "19px",
                            marginRight: "4px",
                          }}
                        />
                      )}
                    </span>
                    <span
                      onClick={() => getUserUp(routeGetOneUser, id_user)}
                      style={{ cursor: "pointer", padding :"0 5px" }}
                    >
                      <BiEdit size={20} color="#FFA300"/>
                    </span>
                    <span
                      onClick={() => getIdUser(id_user)}
                      style={{ cursor: "pointer" }}
                    >
                      <Delet />
                    </span>
                  </div>
                </td>
              </tr>
            );
          })
          }
        </tbody>
      </Table>}

      

      {/* <ContainerPagnination>
        <Paginator
          first={first}
          rows={rows}
          totalRecords={120}
          rowsPerPageOptions={[10, 20, 30]}
          onPageChange={onPageChange}
        />
      </ContainerPagnination> */}

      {/* Modal suppression */}

      <CustumModal
        title=" Êtes Vous Sûr de Vouloir Supprimer Ce Compte"
        show={showDeleteUser}
        handleClose={handleCloseDeleteUser}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic
              outline
              width="40%"
              onClick={() => handleCloseDeleteUser()}
            >
              Annuler
            </ButtonClic>
            <ButtonClic
              bg="#5455FE"
              width="40%"
              onClick={() => suppression(idUser)}
            >
              Valider
            </ButtonClic>
          </div>
        </ModalBodyContainer>
      </CustumModal>

      {/* Modal activation ou desactivation de compte */}
      <CustumModal
        title={`Êtes vous sûr de vouloir ${
          etatActuel ? "activer" : "désactiver"
        } 
        ce compte`}
        show={showCompteUser}
        handleClose={handleCloseCompteUser}
      >
        <ModalBodyContainer>
          <div className="container_button">
            <ButtonClic
              outline
              width="40%"
              onClick={() => handleCloseCompteUser()}
            >
              Annuler
            </ButtonClic>
            <ButtonClic
              bg="#5455FE"
              width="40%"
              onClick={() => modification(idUser, etatActuel)}
            >
              Valider
            </ButtonClic>
          </div>
        </ModalBodyContainer>
      </CustumModal>
      
      {/* info user modal */}
      <CustumModal
        title={`INFORMATION UTILISATEUR`}
        show={see}
        handleClose={handleCloseSee}
      >
        <ModalBodyContainer>
          <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src={linkImg+infoUser.img} height={150}/>
            <Card.Body style={{background :'#E0E0E0'}}>
              <Card.Title>Pseudo :{infoUser.pseudo}</Card.Title>
              <Card.Text>
                <div className="container_info_card">
                  <span className="titre_info_card">Email</span>
                  <span> : {infoUser.email}</span>
                </div>

                <div className="container_info_card">
                  <span className="titre_info_card">Mot de passe</span>
                  <span> : {infoUser.pwd}</span>
                </div>
            
                <div className="container_info_card">
                  <span className="titre_info_card">Téléphone</span>
                  <span> : {infoUser.tel}</span>
                </div>
                
                <div className="container_info_card">
                  <span className="titre_info_card">Adresse</span>
                  <span> : {infoUser.adresse}</span>
                </div>
              </Card.Text>
            </Card.Body>
          </Card>
          <div className="container_button" style={{padding : 20}}>
            <ButtonClic
              bg="#5455FE"
              width="40%"
              onClick={() =>handleCloseSee()}
            >
              Fermer
            </ButtonClic>
          </div>
        </ModalBodyContainer>
      </CustumModal>

      {/* Modal d'ajout User  */}
      <CustumModal
  
        title={ op == 1 ? "Modifier utilisateur" : "Ajouter un nouveau utilisateur"}
        show={ajtUserMo}
        handleClose={handleCloseAjt}
      >
        {
          op == 1 ?
        
        <ModalBodyContainer>
          <span className="label_upload">Modifier photo</span>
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

          
          <p style={{width:'82%', marginTop : 15}}>Pseudo</p>
          <Input
            placeholder="Pseudo"
            width="85%"
            height="48px"
            type="text"
            value={insertUp.pseudo}
            onChange={(v)=>{changeInsert(1,"pseudo",v.target.value)}}
          />
           <p style={{width:'82%'}}>Email</p>
           <Input
            placeholder="Email"
            width="85%"
            height="48px"
            value={insertUp.email}
            onChange={(v)=>{changeInsert(1,"email",v.target.value)}}
          />
          <p style={{width:'82%'}}>Mot de passe</p>
          <Input
            placeholder="Mot de passe"
            width="85%"
            height="48px"
            type="text"
            value={insertUp.pwd}
            onChange={(v)=>{changeInsert(1,"pwd",v.target.value)}}
          />
          
          <p style={{width:'82%'}}>Téléphone</p>
          <Input
            placeholder="Numéro"
            width="85%"
            height="48px"
            type="number"
            value={insertUp.tel}
            onChange={(v)=>{changeInsert(1,"tel",v.target.value)}}
          />

          <p style={{width:'82%'}}>Adresse</p>
          <Input
            placeholder="Adresse"
            width="85%"
            height="48px"
            type="text"
            value={insertUp.adresse}
            onChange={(v)=>{changeInsert(1,"adresse",v.target.value)}}
          />

<p style={{width:'82%'}}>Solde</p>
          <Input
            placeholder="Solde"
            width="85%"
            height="48px"
            type="number"
            value={insertUp.solde}
            onChange={(v)=>{changeInsert(1,"solde",v.target.value)}}
          />
            {
              idTypc == 1 ?
              <Input
              placeholder="Compte particulier"
              width="85%"
              height="48px"
              type="number"
             disabled
            />
            :
            <Input
            placeholder="Compte professionnel"
            width="85%"
            height="48px"
            type="number"
           disabled
          />
            }
         
          
          <ButtonClic bg="#5455FE" width="50%" onClick={()=>create(1, insertUp, insertUp.pwd)}>
            Valider
          </ButtonClic>
      
        </ModalBodyContainer>

           :

        <ModalBodyContainer>
          {/* <span className="label_upload">Ajouter une photo</span>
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
       </PreviewImage> */}

            <p style={{width:'82%', marginTop : 15}}>Pseudo</p>
          <Input
            placeholder="Pseudo"
            width="85%"
            height="48px"
            type="text"
            onChange={(v)=>{changeInsert(0,"pseudo",v.target.value)}}
            style={{marginTop : 10}}
          />

            <p style={{ width: '82%' }}>Email</p>
           <Input
            placeholder="Email"
            width="85%"
            height="48px"
            onChange={(v)=>{changeInsert(0,"email",v.target.value)}}
          />

            <p style={{ width: '82%' }}>Mot de passe</p>
          <Input
            placeholder="Mot de passe"
            width="85%"
            height="48px"
            type="password"
            onChange={(v)=>{changeInsert(0,"pwd",v.target.value)}}
          />

            <p style={{ width: '82%' }}>Confirmer mot de passe</p>
          <Input
            placeholder="Confirmer mot de passe"
            width="85%"
            height="48px"
            type="password"
            onChange={(v)=>{changeInsert(0,"pwd2",v.target.value)}}
          />

            <p style={{ width: '82%' }}>Numéro</p>
          <Input
            placeholder="Numéro"
            width="85%"
            height="48px"
            type="number"
            onChange={(v)=>{changeInsert(0,"tel",v.target.value)}}
          />

          <p style={{width:'82%'}}>Adresse</p>
          <Input
            placeholder="Adresse"
            width="85%"
            height="48px"
            type="text"
            // value="adresse"
            onChange={(v)=>{changeInsert(0,"adresse",v.target.value)}}
          />

            <p style={{ width: '82%' }}>Type de compte</p>
            {
              idTypc == 1 ?
              <Input
              placeholder="Compte particulier"
              width="85%"
              height="48px"
              type="number"
              // value={idTypc}
             disabled
            />
            :
            <Input
            placeholder="Compte professionnel"
            width="85%"
            height="48px"
            type="number"
            // value={idTypc}
           disabled
          />
            }
         
          
          <ButtonClic bg="#5455FE" width="50%" onClick={()=>create(0, insert, cntrlmp_user)}>
            Valider
          </ButtonClic>
      
        </ModalBodyContainer>
        }
      </CustumModal> 



      {/* Confirmation ajout promotion
       */}
      {/* <CustumModal
        headColor={"#F05801"}
        title=" LA PROMOTION
A BIEN ÉTÉ AJOUTÉE"
        show={showModalConfi}
        handleClose={handleCloseModalConfi}
      >
        <ModalBodyContainer>
          <Image src={confirmAjout} />

          <div className="container_button">
            <ButtonClic outline width="40%">
              Créer Une Nouvelle
            </ButtonClic>
            <ButtonClic bg="#5455FE" width="40%">
              Fermé
            </ButtonClic>
          </div>
        </ModalBodyContainer>
      </CustumModal> */}

    </ContainerGeneralTab>
  );
}
