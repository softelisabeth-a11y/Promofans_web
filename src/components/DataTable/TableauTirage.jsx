//Composant
import { ContainerGeneralTab  } from "./TableauStyle";
import CustumModal from "../modal/Modal";
import "bootstrap/dist/css/bootstrap.min.css";
import { ModalBodyContainer } from "../../pages/jeuMois/jeuMoisStyle";
import { ButtonClic, Input } from "../globaux/StyleGlobaux";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import LoaderSp from "../loader/LoaderSpecial";
import { toast } from "react-toastify";

//Composant react-bootstrap
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import React, { useState, useEffect } from "react";

//Composant primereact
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import { SearchInput } from "../globaux/StyleGlobaux";
import searchIcon from "../../assets/components/searchIcon.png";
import { Image } from "../globaux/StyleGlobaux";
import { linkImg, getFunction, routeGetUsers, routeListeJeuMois, createFunction, routeTirageJeuManuel } from "../mesFonction/Function";
import { useNavigate } from "react-router-dom";

export default function TableauTirage({ id }) {
    const navigate = useNavigate()

    const [users, setUsers] = useState([]);
    const [global, setGlobal] = useState([]);
    const [loading, setLoading] = useState(false);
    const [infoJeu, setInfoJeu] = useState(false);
    const [dataChoix, setDataChoix] = useState([]);
    const [reloading, setReloading] = useState(true);
    const [filtre, setFiltre] = useState("");

    const [showDesactive, setShowDesactive] = useState(false);
    const handleCloseDesactive = () => setShowDesactive(false);
    const handleShowDesactive = () => {
        setShowDesactive(true)
    };

    const [showRetour, setShowRetour] = useState(false);
    const handleCloseRetour = () => {
        setShowRetour(false)
        navigate("/jeuMois")
    };
    const handleShowRetour = () => {
        setShowRetour(true)
    };

    const toFiltre = (v) => {
        setFiltre(v)
        if (v != "") {
            const objetsFiltres = global.filter((objet) => {
                return objet.email.toLowerCase().includes(v.toLowerCase()) || objet.code.toLowerCase().includes(v.toLowerCase());
            });
            setUsers(objetsFiltres)

        } else {
            setUsers(global)
        }
    }

    const choixgagnant = (data) => {
        const updatedGlobal = global.map((item) =>
            item.id_user === data.id_user ? { ...item, status: data.action } : item
        );

        setGlobal(updatedGlobal);
        setUsers(updatedGlobal);

        const choix = updatedGlobal.filter((item) => item.status == true)
        setDataChoix(choix);
    };

    const tirage = (data) => {
       

        if (dataChoix.length == parseInt(infoJeu.nbre_gagnant)) {
            setLoading(true)
            const tableSend = data.users.map((item) => {
                return (
                    {
                        ...item,
                        id_jeu: data.jeu.id_jeu,
                        titre: data.jeu.titre,
                        gain: parseInt(data.jeu.gain) / parseInt(data.jeu.nbre_gagnant)
    
                    }
                )
            })
    
    
    
            if (tableSend.length > 0) {
    
                createFunction(routeTirageJeuManuel, { data: JSON.stringify(tableSend) })
                    .then((us) => {
    
                        setLoading(false)
    
                        handleCloseDesactive()
                        handleShowRetour()
    
                    })
                    .catch((error) => {
    
                        //   console.log("error", error) 
                        setLoading(false)
                    });
    
            }
        } else {
            handleCloseDesactive()
            toast.error("Le nombre de gagnant pour ce jeux est : "+infoJeu.nbre_gagnant, {
                position: toast.POSITION.TOP_RIGHT,
              });

        }

    
        

    }

    useEffect(() => {
        setLoading(true)
        getFunction(routeGetUsers)
            .then((r) => {
                setLoading(false)

                const newData = r.map((item) => {
                    return {
                        ...item, status: false
                    }
                })
                setUsers(newData)
                setGlobal(newData)

            })
            .catch((error) => {
                // console.log("error", error);
                setLoading(false)
            });

        getFunction(routeListeJeuMois)
            .then((r) => {
                setLoading(false)

                const lejeu = r.filter((item) => (item.id_jeu == id))
                setInfoJeu(lejeu[0])

            })
            .catch((error) => {
                // console.log("error", error);
                setLoading(false)
            });

    }, [reloading]);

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
                                    <SearchInput type="text" value={filtre} onChange={(v) => toFiltre(v.target.value)} />
                                </div>

                                
                                    {/* dataChoix.length == parseInt(infoJeu.nbre_gagnant) */}
                                 
                                        <ButtonClic
                                            bg="#5455FE"
                                            width="40%"
                                            onClick={() => handleShowDesactive()}
                                        >
                                            Lancer tirage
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
                        <th>Cocher</th>
                        <th>ID</th>
                        <th>Photo</th>
                        <th>Email</th>
                        <th>Phone</th>
                        {/* <th>Type de compte admin</th> */}

                    </tr>
                </thead>
                <tbody>
                    {
                        users.length > 0 &&

                        users.map((item, key) => {
                            return (
                                <tr key={key}>

                                    <td><input type="checkbox" name="" id="" onChange={(e) => choixgagnant({
                                        id_user: item.id_user,
                                        email: item.email,
                                        action: e.target.checked,

                                    })}

                                        checked={item.status}

                                    /></td>
                                    <td>{item.code}</td>
                                    <td><Image src={linkImg + item.img} width={50} height={50} /></td>
                                    <td>{item.email}</td>
                                    <td>{item.tel}</td>

                                </tr>
                            )
                        })

                    }
                </tbody>
            </Table>}



            {/* Modal désactivation */}

            <CustumModal

                title={"Voulez-vous lancer le tirage ?"}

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
                            onClick={() => tirage({
                                jeu: infoJeu,
                                users: dataChoix
                            })}
                        >
                            Valider
                        </ButtonClic>

                    </div>
                </ModalBodyContainer>
            </CustumModal>
            <CustumModal

                title={"TIRAGE REUSSI"}

                show={showRetour}
                handleClose={handleCloseRetour}
            >
                <ModalBodyContainer>
                    <div className="container_button">

                        <div  style={{width : '40%'}}>

                        </div>
                        <ButtonClic
                            bg="#5455FE"
                            width="40%"
                            onClick={() => handleCloseRetour()}
                        >
                            Fermer
                        </ButtonClic>

                    </div>
                </ModalBodyContainer>
            </CustumModal>

        </ContainerGeneralTab>
    );
}