//Composant
import { ContainerGeneralTab } from "../../components/DataTable/TableauStyle";

import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Loader from "../../components/loader/LoaderSpecial";
import CustumModal from "../../components/modal/Modal";
import { ButtonClic } from "../../components/globaux/StyleGlobaux";
import { ModalBodyContainer } from "../promotion/StylePormotion";
import { toast } from "react-toastify";
import LoaderSpecial from "../../components/loader/LoaderSpecial";

//Composant react-bootstrap

import Table from "react-bootstrap/Table";

import Form from "react-bootstrap/Form";


import React, { useState, useEffect } from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { useParams } from "react-router-dom";

//Composant primereact
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import { SearchInput, Input } from "../../components/globaux/StyleGlobaux";
import searchIcon from "../../assets/components/searchIcon.png";
import { Image } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";
import { getIdFunction, routeListe_participants, linkImg,createFunction, routeUpdateUserByAdmin } from "../../components/mesFonction/Function";




export default function TableGagnantPromo() {

    const navigate = useNavigate();

  const { id } = useParams();


  const [loading, setLoading] = useState(false);
  const [datafiltre, setDatFiltre] = useState([]);
  const [global, setGlobal] = useState([]);
  const [filtre, setFiltre] = useState("");
  const [titre, setTitre] = useState("");
  const [gain, setGain] = useState("");
  const [fans, setFans] = useState("");

 //modal confirm DeBloq
 const [showModalRtrDeBloq, setShowModalRtrDeBloq] = useState(false);
 const handleCloseModalRtrDeBloq = () => setShowModalRtrDeBloq(false);
 const handleShowModalRtrDeBloq = () => {
     setShowModalRtrDeBloq(true);
 };

 


  //State et fonction du modal d'activation ou de desactivation de compte

  
  const toFiltre = (v)=>{
   setFiltre(v)
  if(v !=""){
    const objetsFiltres = global.filter((objet) => {
      return objet.User.pseudo.toLowerCase().includes(v.toLowerCase());
    });
      setDatFiltre(objetsFiltres)

  }else{
    setDatFiltre(global)
  }

      
  }

  const checkFans = (fan)=>{
   
    if (fan == "") {
      
      toast.error("Champ obligatoire", {
        position: toast.POSITION.TOP_RIGHT,
        });
        handleCloseModalRtrDeBloq()
    } else {
      setLoading(true)
      handleCloseModalRtrDeBloq
      const resul =  datafiltre.map((item)=>{
        return {
          id_user : item?.User?.id_user,
          email : item?.User?.email,
          solde : parseInt(item?.User?.solde) + parseInt(fan),
          nbr : fan,
          titre :item.Promotion.titre
        }
       })

       const objetSend ={data : JSON.stringify(resul)}

       createFunction(routeUpdateUserByAdmin, objetSend)
       .then(info => {
        handleCloseModalRtrDeBloq()
        setFans("")
        toast.success("Cadeau(x) envoyé(s)", {
          position: toast.POSITION.TOP_RIGHT,
          });
         
          setLoading(false)
       })
       .catch(error => {
        setLoading(false) 
        handleCloseModalRtrDeBloq()
        toast.error("Erreur lors de l'envoie veuillez réessayez", {
          position: toast.POSITION.TOP_RIGHT,
          });
          // console.log("error", error)
       })
    }
    

       
  }

  useEffect(() => {
    setLoading(true)
    
    getIdFunction(routeListe_participants, id)
          .then((us) => {
       
              const rsul = us.filter((item)=>(item.statut == true))
              console.log("us", us)
              setDatFiltre(us)
              setGlobal(us)
              setTitre(us[0].Promotion.titre)

              const gainUnit = us[0].Promotion.gain /  us[0].Promotion.nbre_gagnant
              setGain(gainUnit)
              setLoading(false)
           })
         
        .catch((error) => {
          setLoading(false)
          console.log(error)
        });

  }, []);

  

  return loading ? (<LoaderSpecial/> )
  :
  
  (
    <ContainerGeneralTab>
       <div className="container-btn-tout-liste-jeux">
              <ButtonClic
                      bg="#5455FE"
                      onClick={() => handleShowModalRtrDeBloq()}
                    >
                      Offrir des FANS aux participants
                    </ButtonClic>
              
              </div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container fluid>
          
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              
              <div className="search_container" style={{}}>
              <Image src={searchIcon} width="25px" height="25px" />
        <SearchInput type="text" value={filtre} onChange={(v)=>toFiltre(v.target.value)} />
        <p style={{
          fontSize : 15, 
          fontWeight : "800",
          marginLeft: 15,
        }}>{titre}</p>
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
                
              </div>
             
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginRight: "16px",
                  paddingBottom:"8px"
                }}
              >
                
              </div>
             
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Tableau */}
      {/* {loading ? <Loader />: */}
      <Table className="table-responsive">
       
        <thead>
          <tr>
            <th></th>
            <th>ID</th>
            <th>Photo</th>
            <th>Pseudo</th>
            <th>Email</th>
            <th>Phone</th>
            {/* <th>Gain</th> */}
          </tr>
        </thead>
        <tbody>
          {
         

          datafiltre.map((item, index) => {
          
            return (
              <tr key={index}>
                <td></td>
                
                <td>{item.User.id_user}</td>
                <td><Image src={linkImg+item.User.img} alt="photo gagnant jeu" 
                width={45}
                height={45}
                /></td>
                <td>{item.User.pseudo}</td>
                <td>{item.User.email}</td>
                <td>{item.User.tel}</td>
                {/* <td>{gain}</td> */}
              </tr>
            );
          })
          
          
         
          
          }
        </tbody>
      </Table>

      <CustumModal
                title="NOTIFICATIONS"
                show={showModalRtrDeBloq}
                handleClose={handleCloseModalRtrDeBloq}
            >
                <ModalBodyContainer>
                  
                  <div className="d-flex flex-column aligns-iterms-center">
             <span style={{fontSize : 20, marginBottom :10}}>Insérer le nombre de FANS à offrir</span>
                  <Input
    placeholder="Nombre de FANS"
    width="85%"
    height="48px"
    type="number"
    min={1}
    value={fans}
    onChange={(v)=>setFans(v.target.value)}
  
  />
                  </div>
                  
                    <div style={{ padding: 10, width: "90%" }}></div>
                    <ButtonClic
                        bg="#5455FE"
                        width="40%"
                        onClick={() => checkFans(fans)}
                    >
                        Valider
                    </ButtonClic>
                </ModalBodyContainer>
            </CustumModal>

    </ContainerGeneralTab>
  );
}
