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
import { SelectList, Option } from "../../components/globaux/StyleGlobaux";
import { BsCheckCircleFill } from "react-icons/bs";

//Composant react-bootstrap
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import React, { useState, useEffect } from "react";
import { BiEdit } from "react-icons/bi";

//Composant primereact
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import { SearchInput } from "../../components/globaux/StyleGlobaux";
import searchIcon from "../../assets/components/searchIcon.png";
import { Image } from "../../components/globaux/StyleGlobaux";
import Card from 'react-bootstrap/Card';
import { UploadIcon } from "../../assets/components/ImageSVG";
import { Loader, useToaster } from 'rsuite';
import { getFunction, routeGetAdmins, linkImg, UpdateFunction, verifyAdmin, createFunction, routeCreateAdmin, doubleDeleteFunction, routeDeleteAdmin, routeUpdateAdmin, routeDesactiveAdmin } from "../mesFonction/Function";




// Images et icons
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


export default function TableauAdmin() {

    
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
    const [uploading, setUploading] = React.useState(false);
    const [uploading2, setUploading2] = React.useState(false);
    const [fileInfo, setFileInfo] = React.useState(null);
    const [fileInfo2, setFileInfo2] = React.useState(null);
    const [img, setImg] = useState(null);
    const [img2, setImg2] = useState(null);
    function previewFile(file, callback) {
        const reader = new FileReader();
        reader.onloadend = () => {
            callback(reader.result);
        };
        reader.readAsDataURL(file);
    }

    const [userPourChacCompte, setUserPourChacCompte] = useState([]);
    const [loading, setLoading] = useState(false);
    const [reloading, setReloading] = useState(true);
    const [datafiltre, setDatFiltre] = useState([]);
    const [filtre, setFiltre] = useState("");
    const [desactiv, setDesactiv] = useState(false);
    const id_admin = localStorage.getItem("id_admin");

    let initial = {
        email: "",
        pwd: "",
        tel: "",
        type: "Admin"

    }
    const [insert, setInsert] = useState(initial)
    const [insertUp, setInsertUp] = useState({})
    const [cntrlmp_user, setCntrlmp_user] = useState("")
    const [op, setOp] = useState(0)
    const [opUpd, setOpUpd] = useState(0)
    const [dasaId, setDasaId] = useState("")
    const [dasaop, setDasaop] = useState("")
    // delete
    const [id_adminUp, setId_adminUp] = useState("")
    const [id_userUp, setId_userUp] = useState("")


    // chargement info
    const [infoUser, setInfoUser] = useState({});

    const [showDeleteUser, setShowDeleteUser] = useState(false);
    const handleCloseDeleteUser = () => setShowDeleteUser(false);


    const [showDesactive, setShowDesactive] = useState(false);
    const handleCloseDesactive = () => setShowDesactive(false);
    const handleShowDesactive = (op, id) => {
        setDasaId(id)
        setDasaop(op)
        setShowDesactive(true)
    };

    const handleShowDeleteUser = (op) => {
        setShowDeleteUser(true);

        if (op == 1) {
            setOpUpd(op)
            setChg(true)
        } else {
            setChg(false)
            setOpUpd(op)
           
        }

    }


    const [see, setSee] = useState(false);
    const handleCloseSee = () => setSee(false);
    const handleShowSee = () => setSee(true);

    // ajout user
    const [ajtUserMo, setAjtUserMo] = useState(false);
    const handleCloseAjt = () => setAjtUserMo(false);
    const handleShowAjt = (op) => {
        setAjtUserMo(true)
        if (op == 0) setOp(0)
    }


    //State et fonction du modal d'activation ou de desactivation de compte

    const getModification = (data) => {
        setOp(1)

        const adminUp = {
            id_admin: data.id_admin,
            img: linkImg + data.img,
            email: data.email,
            password: data.password,
            tel: data.tel,
            id_user: data.img,
            type_admin: "Admin",
        }
        setFile2(data.img)
        setInsertUp(adminUp)

        handleShowAjt(null)

    };
    const getSuppression = (id_admin, id_user) => {

        setId_adminUp(id_admin)
        setId_userUp(id_user)
        handleShowDeleteUser(2)


    };
    const suppression = (route, id_admin, id_user) => {

        handleCloseDeleteUser()
        doubleDeleteFunction(route, id_admin, id_user)
            .then(result => {

                toast.success(result, {
                    position: toast.POSITION.TOP_RIGHT,
                });

                setReloading(!reloading)
                setLoading(false)
            })
            .catch(error => {
                toast.error(error.message, {
                    position: toast.POSITION.TOP_RIGHT,
                });
                setLoading(false)
            });
    };


    const toFiltre = (v) => {
        setFiltre(v)
        if (v != "") {
            const objetsFiltres = userPourChacCompte.filter((objet) => {
                return objet.email.toLowerCase().includes(v.toLowerCase());
            });
            setDatFiltre(objetsFiltres)

        } else {
            setDatFiltre(userPourChacCompte)
        }

    }

    const changeInsert = (op, lib, val) => {
        if (op == 0) {

            if (lib == "email") {

                const nouvelObjet = { ...insert, email: val };

                setInsert(nouvelObjet)

            }

            if (lib == "pwd") {

                const nouvelObjet = { ...insert, pwd: val };

                setInsert(nouvelObjet)

            }
            if (lib == "pwd2") {

                setCntrlmp_user(val)

            }
            if (lib == "tel") {

                const nouvelObjet = { ...insert, tel: val };

                setInsert(nouvelObjet)

            }
            if (lib == "type") {

                const nouvelObjet = { ...insert, type: val };

                setInsert(nouvelObjet)

            }

        } else {


            if (lib == "email") {

                const nouvelObjet = { ...insertUp, email: val };

                setInsertUp(nouvelObjet)

            }

            if (lib == "tel") {

                const nouvelObjet = { ...insertUp, tel: val };

                setInsertUp(nouvelObjet)

            }
            if (lib == "pwd") {

                const nouvelObjet = { ...insertUp, password: val };

                setInsertUp(nouvelObjet)

            }

            if (lib == "type") {

                const nouvelObjet = { ...insertUp, type_admin: val };

                setInsertUp(nouvelObjet)

            }


        }


    }


    const create = (op, insert, pwd2) => {

        setLoading(true)

        const vide =
            insert.email != "" &&
            insert.password != "" &&
            insert.tel != "" &&
            insert.img != "" &&
            insert.type_admin != ""

        if (vide) {

            verifyAdmin(insert, pwd2)
                .then((res) => {

                    if (res == "success") {

                        if (op == 0) {

                            const formData = new FormData();

                            formData.append("image", file);
                            formData.append("email", insert.email);
                            formData.append("pwd", insert.pwd);
                            formData.append("tel", insert.tel);
                            formData.append("type", "Admin");

                            createFunction(routeCreateAdmin, formData)
                                .then(result => {
                                    if (result.message.search('existe') >= 0){
                                        setLoading(false)
                                        setFile(null)
                                        toast.error(result.message, {
                                            position: toast.POSITION.TOP_RIGHT,
                                        });
                                    }else{
                                        toast.success(result.message, {
                                            position: toast.POSITION.TOP_RIGHT,
                                        });
                                        setFile(null)
                                        setReloading(!reloading)
                                        setLoading(false)
                                        handleCloseAjt()
                                    }
                                })
                                .catch(error => {
                                    console.log("error", error)
                                    setFile(null)
                               
                                    toast.error(error.message, {
                                        position: toast.POSITION.TOP_RIGHT,
                                    });
                                    setLoading(false)
                                });
                        } else {

                            const formData = new FormData();
                            if (file) formData.append("image", file);
                            formData.append("email", insert.email);
                            formData.append("password", insert.password);
                            formData.append("tel", insert.tel);
                            formData.append("type_admin", "Admin");


                            // for (const [clé, valeur] of formData) {
                            //     console.log(`Clé : ${clé}, Valeur : ${valeur}`);
                            // }

                            UpdateFunction(routeUpdateAdmin, insert.id_admin, formData)
                                .then((us) => {

                                    setOp(0)
                                    toast.success("Admin modifié avec success", {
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
        } else {
            toast.error("Tous les champs sont obligatoires", {
                position: toast.POSITION.TOP_RIGHT,
            });
            setLoading(false)
        }


    }


    const desactiveCpt = (op, id) => {
        handleCloseDesactive()
        let data
        let msg
        if (op == 0) {

            data = {
                etat_cpt: false
            }
            msg = "Désactivation réussie"

        } else {
            data = {
                etat_cpt: true
            }
            msg = "Activation réussie"
        }
        UpdateFunction(routeDesactiveAdmin, id, data)
            .then((us) => {
                toast.success(msg, {
                    position: toast.POSITION.TOP_RIGHT,
                });

                setReloading(!reloading)
                setLoading(false)
            })
            .catch((error) => {

                toast.error(error, {
                    position: toast.POSITION.TOP_RIGHT,
                });
                setLoading(false)
            });

    }

    useEffect(() => {

        getFunction(routeGetAdmins)
            .then((r) => {
                const fil = r.filter((item) => (item.id_admin == id_admin))

                if (fil[0].type_admin == "super") {
                    setDesactiv(true)
                    setDatFiltre(r)
                    setUserPourChacCompte(r)

                } else {
                    const fil = r.filter((item) => (item.type_admin == "Admin"))
                    setDatFiltre(fil)
                    setUserPourChacCompte(fil)

                }


                setLoading(false)

            })
            .catch((error) => {
                console.log("error", error);
                setLoading(false)
            });

    }, [reloading]);

        return loading ? (<Loader/>) :
        (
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
                                        <SearchInput type="text" value={filtre} onChange={(v) => toFiltre(v.target.value)} />
                                    </div>

                                    <ButtonClic
                                        bg="#5455FE"
                                        width="70%"
                                        onClick={() => handleShowAjt(0)}
                                    >
                                        Ajouter un administrateur
                                    </ButtonClic>
                                </div>
                            </Nav>

                            <Form className="d-flex">
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        marginRight: "16px",
                                        paddingBottom: "8px"
                                    }}
                                >

                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        marginRight: "16px",
                                        paddingBottom: "8px"
                                    }}
                                >

                                </div>

                            </Form>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>

                {/* Tableau */}
                {loading ? <LoaderSp /> : <Table className="table-responsive">
                    <thead>
                    <tr>
                        <th></th>
                        <th>ID</th>
                        <th>Photo</th>
                        <th>Email</th>
                        <th>Mot de passe</th>
                        <th>Phone</th>
                        {/* <th>Type de compte admin</th> */}
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {


                        datafiltre.map((admin, index) => {
                            const { id_admin, img, email, password, tel, type_admin, id_user, etat_cpt } = admin;
                            return (
                                <tr key={index}>
                                    <td></td>
                                    <td>{id_admin}</td>
                                    <td> <Image src={linkImg + img} width={50} height={50} /></td>
                                    <td>{email}</td>
                                    <td>{password}</td>
                                    <td>{tel}</td>
                                    {/* <td>{type_admin}</td> */}
                                    <td>
                                        <div className="les_actions">


                        <span
                            onClick={() => getModification(admin)}
                            style={{ cursor: "pointer", padding: "0 5px" }}
                        >
                          <BiEdit size={20} color="#FFA300" />
                        </span>
                                            <span
                                                onClick={() => getSuppression(id_admin, id_user)}
                                                style={{ cursor: "pointer" }}
                                            >
                          <Delet />
                        </span>
                                            {
                                                desactiv && (
                                                    etat_cpt == true ?
                                                        <span
                                                            onClick={() => handleShowDesactive(0, id_admin)}
                                                            style={{ cursor: "pointer" }}
                                                        >
                                <Inact />
                              </span>
                                                        :
                                                        <span
                                                            onClick={() => handleShowDesactive(1, id_admin)}
                                                            style={{ cursor: "pointer" }}
                                                        >
                                {/* <Inact />  */}
                                                            <BsCheckCircleFill
                                                                style={{
                                                                    color: "green",
                                                                    height: "18px",
                                                                    width: "19px",
                                                                    marginRight: "4px",
                                                                }}
                                                            />
                              </span>
                                                )


                                            }

                                        </div>
                                    </td>
                                </tr>
                            );
                        })
                    }
                    </tbody>
                </Table>}



                {/* Modal désactivation */}

                <CustumModal

                    title={dasaop == 0 ? "Êtes Vous Sûr de Vouloir désactiver cet admin" : "Êtes Vous Sûr de Vouloir réactiver cet admin"}

                    show={showDesactive}
                    handleClose={handleCloseDesactive}
                >
                    <ModalBodyContainer>
                        <div className="container_button">
                            <ButtonClic
                                outline
                                width="40%"
                                onClick={() => handleCloseDesactive()}
                            >
                                Annuler
                            </ButtonClic>

                            <ButtonClic
                                bg="#5455FE"
                                width="40%"
                                onClick={() => desactiveCpt(dasaop, dasaId)}
                            >
                                Valider
                            </ButtonClic>

                        </div>
                    </ModalBodyContainer>
                </CustumModal>
                <CustumModal

                    title={opUpd == 1 ? " Êtes Vous Sûr de Vouloir modifier Ce Compte" : " Êtes Vous Sûr de Vouloir Supprimer Ce Compte"}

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

                            {
                                opUpd == 1 ?
                                    <ButtonClic
                                        bg="#5455FE"
                                        width="40%"

                                    >
                                        Valider
                                    </ButtonClic>
                                    :
                                    <ButtonClic
                                        bg="#5455FE"
                                        width="40%"
                                        onClick={() => suppression(routeDeleteAdmin, id_adminUp, id_userUp)}
                                    >
                                        Valider
                                    </ButtonClic>
                            }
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
                            <Card.Img variant="top" src={linkImg + infoUser.img} height={150} />
                            <Card.Body style={{ background: '#E0E0E0' }}>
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

                                </Card.Text>

                            </Card.Body>
                        </Card>
                        <div className="container_button" style={{ padding: 20 }}>
                            <ButtonClic
                                bg="#5455FE"
                                width="40%"
                                onClick={() => handleCloseSee()}
                            >
                                Fermer
                            </ButtonClic>
                        </div>
                    </ModalBodyContainer>
                </CustumModal>

                {/* Modal d'ajout User  */}
                <CustumModal

                    title={op == 1 ? "Modifier un administrateur" : "Ajouter un administrateur"}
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

                                <p style={{ width: '82%', marginTop: 15 }}>Email</p>

                                <Input
                                    placeholder="Email"
                                    width="85%"
                                    height="48px"
                                    value={insertUp.email}
                                    onChange={(v) => { changeInsert(1, "email", v.target.value) }}
                                />
                                <p style={{ width: '82%' }}>Mot de passe</p>
                                <Input
                                    placeholder="Mot de passe"
                                    width="85%"
                                    height="48px"
                                    type="text"
                                    value={insertUp.password}
                                    onChange={(v) => { changeInsert(1, "pwd", v.target.value) }}
                                />

                                <p style={{ width: '82%' }}>Téléphone</p>
                                <Input
                                    placeholder="Numéro"
                                    width="85%"
                                    height="48px"
                                    type="number"
                                    value={insertUp.tel}
                                    onChange={(v) => { changeInsert(1, "tel", v.target.value) }}
                                />

                                {/* <SelectList
                                 width="85%"
                                 height="48px"
                                 onChange={(v)=>{changeInsert(1,"type",v.target.value)}}
                                 style={{marginBottom: 10}}
                                 >
                                 <Option value={insertUp.type_admin}>{insertUp.type_admin}</Option>
                                 <Option value="Super">Super</Option>
                                 <Option value="Admin">Admin</Option>

                                 </SelectList> */}


                                <ButtonClic bg="#5455FE" width="50%" onClick={() => create(1, insertUp, insertUp.pwd)}>
                                    Valider
                                </ButtonClic>

                            </ModalBodyContainer>

                            :

                            <ModalBodyContainer>
                                <span className="label_upload">Ajouter une photo</span>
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
                                <p style={{ width: '82%', marginTop: 10 }}>Email</p>
                                <Input
                                    placeholder="Email"
                                    width="85%"
                                    height="48px"
                                    type="text"
                                    onChange={(v) => { changeInsert(0, "email", v.target.value) }}
                                    style={{ marginTop: 10 }}
                                />

                                <p style={{ width: '82%' }}>Mot de passe</p>
                                <Input
                                    placeholder="Mot de passe"
                                    width="85%"
                                    height="48px"
                                    type="password"
                                    onChange={(v) => { changeInsert(0, "pwd", v.target.value) }}
                                />

                                <p style={{ width: '82%' }}>Confirmer mot de passe</p>
                                <Input
                                    placeholder="Confirmer mot de passe"
                                    width="85%"
                                    height="48px"
                                    type="password"
                                    onChange={(v) => { changeInsert(0, "pwd2", v.target.value) }}
                                />

                                <p style={{ width: '82%' }}>Numéro</p>
                                <Input
                                    placeholder="Numéro"
                                    width="85%"
                                    height="48px"
                                    type="number"
                                    // onWheel={handleWheel}
                                    onChange={(v) => { changeInsert(0, "tel", v.target.value) }}
                                />
                                {/* <SelectList
                                 width="85%"
                                 height="48px"
                                 onChange={(v)=>{changeInsert(0,"type",v.target.value)}}
                                 style={{marginBottom: 10}}
                                 >
                                 <Option value="">Choisir le type d'adminitrateur</Option>
                                 <Option value="Super">Super</Option>
                                 <Option value="Admin">Admin</Option>

                                 </SelectList> */}



                                <ButtonClic bg="#5455FE" width="50%" onClick={() => create(0, insert, cntrlmp_user)}>
                                    Valider
                                </ButtonClic>

                            </ModalBodyContainer>
                    }
                </CustumModal>

            </ContainerGeneralTab>
        );
    }