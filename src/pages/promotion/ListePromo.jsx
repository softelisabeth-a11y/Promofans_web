import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';
import React, { useState, useEffect } from "react";
import {
    ContainerListePromo,
    UploaderCustum,
    PreviewImage,
    ModalBodyContainer,
} from "./StylePormotion";
import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import retourDelete from "../../assets/components/retourDelete.png";
import confAjtPromotion from "../../assets/components/confAjtPromo.png";
import { UploadIcon } from "../../assets/components/ImageSVG";
import { toast } from "react-toastify";
import CustumModal from "../../components/modal/Modal";
import { useNavigate, useParams } from "react-router-dom";
import { Loader } from 'rsuite';
import {
    Input,
    Textearea,
    Option,
    ButtonClic,
    Image,
    SelectList,
} from "../../components/globaux/StyleGlobaux";
import SearchBar from "../../components/globaux/SearchBar";
import Card from 'react-bootstrap/Card';
import CardPromo from "../../components/globaux/CardPromo";
import {
    getFunction,
    routeListePromo,
    routeTypePromo,
    UpdateFunction,
    deleteFunction,
    routeTypeTirage,
    createFunction,
    routeCreatePromo,
    getIdFunction,
    routeOnePromo,
    routeUpdatePromo,
    linkImg,
    routeGetOneUser

} from "../../components/mesFonction/Function";
import LoaderSpecial from "../../components/loader/LoaderSpecial";

const ListePromo = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const id_user = localStorage.getItem("id_user");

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

    // modal info
    const [see, setSee] = useState(false);
    const handleCloseSee = () => setSee(false);
    const handleShowSee = () => setSee(true);

    // chargement info 
    const [infoUser, setInfoUser] = useState({});

    const [count, setCount] = useState(0);
    const [typePromo, setTypePromo] = useState([]);
    const [typeTirage, setTypeTirage] = useState([]);
    const [aff, setAff] = useState([]);
    const [global, setGlobal] = useState([]);
    const [loader, setLoader] = useState(false);
    const [reloading, setReloading] = useState(true);
    const [idUp, setIdUp] = useState();
    const [routeUp, setRouteUp] = useState();
    const [recharge, setRecharge] = useState(false);
    const [userAddress, setUserAddress] = useState('Porto')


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

    let initial = {
        titre: "",
        descrip: "",
        prix: "",
        pp: "",
        limit: "",
        gain: "1",
        gg: "1",
        adresse: userAddress,
        id_t: "1",
        id_p: "2",
        id_user,
    }

    const [insert, setInsert] = useState(initial)
    const [insertUp, setInsertUp] = useState({})
    const [cntrlmp_user, setCntrlmp_user] = useState("")
    const [op, setOp] = useState(0)
    const [opUpd, setOpUpd] = useState(0)

    // delete
    const [id_adminUp, setId_adminUp] = useState("")
    const [id_userUp, setId_userUp] = useState("")

    //modal restaurant
    const [showModalConfi, setShowModalConfi] = useState(false);
    const handleCloseModalConfi = () => setShowModalConfi(false);
    const handleShowModalConfi = (route, id) => {
        setShowModalConfi(true);
        setIdUp(id);
        setRouteUp(route);
    };

    //modal retour sup
    const [showModalRSup, setShowModalRSup] = useState(false);
    const handleCloseModalRSup = () => setShowModalRSup(false);
    const handleShowModalRSup = () => setShowModalRSup(true);

    //modal confirm bloq
    const [showModalBloq, setShowModalBloq] = useState(false);
    const handleCloseModalBloq = () => setShowModalBloq(false);
    const handleShowModalBloq = (route, id) => {
        setShowModalBloq(true);
        setIdUp(id);
        setRouteUp(route);
    };
    //modal confirm bloq
    const [showModalRtrBloq, setShowModalRtrBloq] = useState(false);
    const handleCloseModalRtrBloq = () => setShowModalRtrBloq(false);
    const handleShowModalRtrBloq = () => {
        setShowModalRtrBloq(true);
    };
    //modal confirm bloq
    const [showModalDeBloq, setShowModalDeBloq] = useState(false);
    const handleCloseModalDeBloq = () => setShowModalDeBloq(false);
    const handleShowModalDeBloq = (route, id) => {
        setShowModalDeBloq(true);
        setIdUp(id);
        setRouteUp(route);
    };
    //modal confirm DeBloq
    const [showModalRtrDeBloq, setShowModalRtrDeBloq] = useState(false);
    const handleCloseModalRtrDeBloq = () => setShowModalRtrDeBloq(false);
    const handleShowModalRtrDeBloq = () => {
        setShowModalRtrDeBloq(true);
    };

    // ajout user
    const [ajtUserMo, setAjtUserMo] = useState(false);
    const handleCloseAjt = () => setAjtUserMo(false);
    const handleShowAjt = (op) => {
        fetchUserAdresse(id_user)
        setAjtUserMo(true)
        if (op == 0) setOp(0)
    }

    // Récupération des infos user et activation de la boite de dialogue
    const getInfoUser = (item) => {
        setInfoUser(item)
        handleShowSee()
    }

    const filterListe = async (lib, value) => {
        if (lib === "inp") {
            if (value !== "") {

                const objetsFiltres_desc = global.filter((objet) => {
                    return objet.desc_promo.toLowerCase().includes(value.toLowerCase());
                });

                const objetsFiltres_titre = global.filter((objet) => {
                    return objet.titre.toLowerCase().includes(value.toLowerCase());
                });

                const objetsFiltres_pseudo = global.filter((objet) => {
                    return objet.User.pseudo.toLowerCase().includes(value.toLowerCase());
                });

                // Créer un ensemble pour garder une trace des IDs uniques
                const idSet = new Set();
                const objetsFiltresUniques = [];

                // Ajouter les objets de objetsFiltres_desc dans objetsFiltresUniques
                objetsFiltres_desc.forEach((objet) => {
                    idSet.add(objet.id_promo);
                    objetsFiltresUniques.push(objet);
                });

                // Ajouter les objets de objetsFiltres_pseudo s'ils ne sont pas déjà dans objetsFiltresUniques
                // objetsFiltres_pseudo.forEach((objet) => {
                //     if (!idSet.has(objet.id_promo)) {
                //         idSet.add(objet.id_promo);
                //         objetsFiltresUniques.push(objet);
                //     }
                // });

                // Ajouter les objets de objetsFiltres_titre s'ils ne sont pas déjà dans objetsFiltresUniques
                objetsFiltres_titre.forEach((objet) => {
                    if (!idSet.has(objet.id_promo)) {
                        idSet.add(objet.id_promo);
                        objetsFiltresUniques.push(objet);
                    }
                });

                setAff(objetsFiltresUniques);
            } else {
                setRecharge(!recharge);
            }
        } else {
            if (value === "tous") {
                setAff(global);
            } else {
                const objetsFiltres = global.filter((objet) => {
                    return objet.id_tp_promo == value;
                });
                setAff(objetsFiltres);
            }
        }
    };

    const dispacheActivator = (op, route, id) => {

        if (op == "del") {
            handleShowModalConfi(route, id);
        } else if (op == "bloq") {
            handleShowModalBloq(route, id);
        } else {
            handleShowModalDeBloq(route, id);
        }
    };

    const gestEtat = (op, route, id) => {
        handleCloseModalBloq()

        if (op == "bloq") {
            setLoader(true);
            const data = {
                statut: true,
            };
            const formData = new FormData();
            formData.append("insert", JSON.stringify(data));
            UpdateFunction(route, id, formData)

                .then((us) => {
                    setLoader(false);
                    handleCloseModalBloq();
                    handleShowModalRtrBloq();
                 
                    setRecharge(!recharge);
                })
                .catch((error) => {

                    console.log("mon error", error);
                    setLoader(false);
                    handleCloseModalBloq();
                    handleShowModalRtrBloq();
                    setRecharge(!recharge);
                });
        } else if (op == "del") {
            setLoader(true);
            deleteFunction(route, id)
                .then((us) => {
                    setLoader(false);
                    handleCloseModalConfi();
                    handleShowModalRSup();
                    setRecharge(!recharge);
                })
                .catch((error) => {
                    console.log("mon error", error);
                    setLoader(false);
                });
        } else {
            const formData = new FormData();

            const data = {
                statut: false,
            };
            formData.append("insert", JSON.stringify(data));

            UpdateFunction(route, id, formData)
                .then((us) => {
                    setLoader(false);
                    handleCloseModalDeBloq();
                    handleShowModalRtrDeBloq();
                   
                    setRecharge(!recharge);
                })
                .catch((error) => {
                    console.log("mon error", error);
                    setLoader(false);
                    handleCloseModalDeBloq();
                    handleShowModalRtrDeBloq();
                    setRecharge(!recharge);
                });
        }
    };

    const decrementCount = (op) => {
        // if (count > 0) {
        //     setCount(parseInt(count, 10) - 1);
        //     changeInsert(op, "limit", count)
        // }
        setCount(prevCount => {
            if (prevCount > 0) {
                changeInsert(op, "limit", parseInt(prevCount) - 1);
                return parseInt(prevCount) - 1;
            }
            return prevCount;
        });
    };
    
    const incrementCount = (op) => {
        // setCount(parseInt(count, 10) + 1);
        // changeInsert(op, "limit", count)
        setCount(prevCount => {
            changeInsert(op, "limit", parseInt(prevCount) + 1);
            return parseInt(prevCount) + 1;
        });
    };

    const changeInsert = (op, lib, val) => {

        if (op == 0) {
            if (lib == "titre") {
                const nouvelObjet = { ...insert, titre: val };
                setInsert(nouvelObjet)
            }

            if (lib == "descrip") {
                const nouvelObjet = { ...insert, descrip: val };
                setInsert(nouvelObjet)
            }

            if (lib == "prix") {
                const nouvelObjet = { ...insert, prix: val };
                setInsert(nouvelObjet)
            }

            if (lib == "pp") {
                const nouvelObjet = { ...insert, pp: val };
                setInsert(nouvelObjet)
            }

            if (lib == "limit") {
                const nouvelObjet = { ...insert, limit: val };
                setInsert(nouvelObjet)
            }

            if (lib == "gain") {
                const nouvelObjet = { ...insert, gain: val };
                setInsert(nouvelObjet)
            }

            if (lib == "gg") {
                const nouvelObjet = { ...insert, gg: val };
                setInsert(nouvelObjet)
            }

            if (lib == "adresse") {
                const nouvelObjet = { ...insert, adresse: val };
                setInsert(nouvelObjet)
            }

            if (lib == "id_t") {
                const nouvelObjet = { ...insert, id_t: val };
                setInsert(nouvelObjet)
            }

            if (lib == "id_p") {
                const nouvelObjet = { ...insert, id_p: val };
                setInsert(nouvelObjet)
            }

        } else {

            if (lib == "titre") {
                const nouvelObjet = { ...insertUp, titre: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "descrip") {
                const nouvelObjet = { ...insertUp, desc_promo: val };
                setInsertUp(nouvelObjet)
            }
            
            if (lib == "prix") {
                const nouvelObjet = { ...insertUp, prix: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "pp") {
                const nouvelObjet = { ...insertUp, pp: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "limit") {
                const nouvelObjet = { ...insertUp, limit: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "gain") {
                const nouvelObjet = { ...insertUp, gain: val };
                setInsertUp(nouvelObjet)
            }
            if (lib == "gg") {
                const nouvelObjet = { ...insertUp, nbre_gagnant: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "adresse") {
                const nouvelObjet = { ...insertUp, adresse: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "id_t") {
                const nouvelObjet = { ...insertUp, id_tp_tirage: val };
                setInsertUp(nouvelObjet)
            }

            if (lib == "id_p") {
                const nouvelObjet = { ...insertUp, id_tp_promo: val };
                setInsertUp(nouvelObjet)
            }
        }

    }

    const fetchUserAdresse = (id) => {
        getIdFunction(routeGetOneUser, id)
        .then((res) => {
            setUserAddress(res.adresse)
        })
        .catch((error) => {
             console.log("error", error)
        });
    }

    const ajoutPromo = (op, insert, route) => {
        setLoader(true)

        // console.log(insert.titre, insert.descrip, insert.prix, insert.pp, insert.limit, insert.adresse );

        if (op == 0) {

            const vide = insert.titre != "" &&
                insert.descrip != "" &&
                insert.prix != "" &&
                insert.pp != "" &&
                insert.limit != "" &&
                insert.adresse != ""

            if (vide) {

                if (insert.prix > 0 && insert.pp > 0 && insert.gain > 0 && insert.gg > 0) {

                    if (parseFloat(insert.prix) > parseFloat(insert.pp)){
                   
                        const formData = new FormData();

                        formData.append("image", file);
                        formData.append("insert", JSON.stringify(insert));

                        //  for (const [clé, valeur] of formData) {
                        //             console.log(`Clé : ${clé}, Valeur : ${valeur}`);
                        //         }

                        createFunction(route, formData)
                            .then(result => {

                                toast.success(result.message, {
                                    position: toast.POSITION.TOP_RIGHT,
                                });
                                setFile(null)
                                setReloading(!reloading)
                                setLoader(false)
                                handleCloseAjt()
                            })
                            .catch(error => {
                        
                                console.log("error", error)
                                toast.error(error.message, {
                                    position: toast.POSITION.TOP_RIGHT,
                                });
                                setLoader(false)
                            });


                    } else {
                        toast.error("Le prix promotionnel doit être inférieur au prix de vente", {
                            position: toast.POSITION.TOP_RIGHT,
                        });
                        setLoader(false)
                        setReloading(!reloading)
                        setFileInfo2(null)
                    }
                } else {
                    toast.error("Les montants doivent être supérieur à zéro", {
                        position: toast.POSITION.TOP_RIGHT,
                    });
                    setLoader(false)
                    setReloading(!reloading)
                    setFileInfo2(null)
                }


            } else {
                toast.error("Tous les champs sont obligatoires", {
                    position: toast.POSITION.TOP_RIGHT,
                });
                setLoader(false)
                setFileInfo2(null)
            }



        } else {

            const vide = insert.titre != "" &&
                insert.desc_promo != "" &&
                insert.prix != "" &&
                insert.pp != "" &&
                insert.limit != "" &&
                insert.gain != "" &&
                insert.adresse != "" &&
                insert.nbre_gagnant != "" &&
                insert.id_tp_tirage != "" &&
                insert.id_tp_promo != ""



            if (vide) {
                if (insert.prix > 0 && insert.pp > 0 && insert.gain > 0 && insert.nbre_gagnant > 0) {
                    if (parseFloat(insert.prix) > parseFloat(insert.pp)) {
                        const data = {
                            titre: insert.titre,
                            desc_promo: insert.desc_promo,
                            prix: insert.prix,
                            pp: insert.pp,
                            limit: insert.limit,
                            gain: insert.gain,
                            adresse: insert.adresse,
                            nbre_gagnant: insert.nbre_gagnant,
                            id_tp_tirage: insert.id_tp_tirage,
                            id_tp_promo: insert.id_tp_promo
                        }
                        const formData = new FormData();
                        if (file) formData.append("image", file);
                        formData.append("insert", JSON.stringify(data));


                        // for (const [clé, valeur] of formData) {
                        //     console.log(`Clé : ${clé}, Valeur : ${valeur}`);
                        // }
                        handleCloseAjt()
                        UpdateFunction(route, insert.id_promo, formData)
                            .then((us) => {
                           
                                setOp(0)
                                toast.success("Promotion modifiée avec success", {
                                    position: toast.POSITION.TOP_RIGHT,
                                });

                                setReloading(!reloading)
                                setLoader(false)
                               
                            })
                            .catch((error) => {
                                setOp(0)
                                toast.success("Promotion modifiée avec success", {
                                    position: toast.POSITION.TOP_RIGHT,
                                });
                                setLoader(false)
                                setReloading(!reloading)
                            });
                    } else {
                        toast.error("Le prix promotionnel doit être inférieur au prix de vente", {
                            position: toast.POSITION.TOP_RIGHT,
                        });
                        setLoader(false)
                        setReloading(!reloading)
                    }
                } else {
                    toast.error("Les montants doivent être supérieur à zéro", {
                        position: toast.POSITION.TOP_RIGHT,
                    });
                    setLoader(false)
                    setReloading(!reloading)
                }

            } else {
                toast.error("Tous les champs sont obligatoires", {
                    position: toast.POSITION.TOP_RIGHT,
                });
                setLoader(false)
                setReloading(!reloading)
            }

        }

    }

    const startUp = (id) => {
  
        setOp(1)
    
        getIdFunction(routeOnePromo, id)
            .then((us) => {

                setChg(true)

                let initial = {
                    id_promo: us.id_promo,
                    img: us.img,
                    titre: us.titre,
                    desc_promo: us.desc_promo,
                    prix: us.prix,
                    pp: us.pp,
                    limit: us.limit,
                    gain: us.gain,
                    adresse: us.adresse,
                    nbre_gagnant: us.nbre_gagnant,
                    id_tp_tirage: us.id_tp_tirage,
                    id_tp_promo: us.id_tp_promo

                }
               
                setFile2(us.img)
                setInsertUp(initial)
                setCount(us.limit)
                handleShowAjt(1)

            })
            .catch((error) => {

                console.log("error", error)
            });
    }

    const reloader = () => {
        setReloading(!reloading)
    }

    useEffect(() => {
        setLoader(true);

        getFunction(routeListePromo)
            .then((r) => {
                const rsul = [];
                if (id == 1) {
                    r.map((item) => {
                        const dateFin = new Date(item.date_fin);
                        const maintenant = new Date();
                        const diff = dateFin - maintenant;
                        if (item.etat_promo == true && item.statut == 0 && diff > 0) return rsul.push(item);
                    });
                    setGlobal(rsul)
                    setAff(rsul);
                    setLoader(false);
                }

                if (id == 2) {
                    r.map((item) => {
                        if (item.etat_promo == false && item.statut == 0) return rsul.push(item);
                    });
                    setGlobal(rsul)
                    setAff(rsul);
                    setLoader(false);
                }

                if (id == 3) {
                    r.map((item) => {
                        if (item.statut == true) return rsul.push(item);
                    });
                    setGlobal(rsul)
                    setAff(rsul);
                    setLoader(false);
                }
                if (id == 4) {
                    r.map((item) => {
                        const dateFin = new Date(item.date_fin);
                        const maintenant = new Date();
                        const diff = dateFin - maintenant;
                     
                        if (item.date_fin != null && diff <= 0) return rsul.push(item);
                    });
                    setGlobal(rsul)
                    setAff(rsul);
                    setLoader(false);
                }
            })
            .catch((error) => {
                console.log("error", error);
                setLoader(false);
            });

        getFunction(routeTypePromo)
            .then((r) => {
                setTypePromo(r);
                setLoader(false);
            })
            .catch((error) => {
                console.log("error", error);
                setLoader(false);
            });

        getFunction(routeTypeTirage)
            .then((r) => {
                setTypeTirage(r);
                setLoader(false);
            })
            .catch((error) => {
                console.log("error", error);
                setLoader(false);
            });

        // getIdFunction(routeGetOneUser, id_user)
        //     .then((r) => {
        //         setUserAddress(r.adresse)
        //     })
        //     .catch((error) => {
        //         console.log("error", error)
        //     });

    }, [reloading, recharge]);
    return (
        <ContainerListePromo>
            <HeaderResponsive />
            <div className="container_nav_vertical">
                <NavBarHorizontal />
            </div>

            <div className="container_nav_horizontal">
                <NavBarVertical titre="Promotions" />

                <div className="components_container">
                    
                    <SearchBar
                        onClickRetour={() => navigate("/promotion")}
                        onClick={() => handleShowAjt(0)}
                        data={typePromo}
                        filterListe={filterListe}
                        id={id}
                    />

                    <div className="container_body">
                        <p
                            className="titre"

                        >
                            {/* {(() => {
                                switch (id) {
                                    case "lancées":
                                        "Promotions lancées";
                                    case "non_lancées":
                                        "Promotions non lancées";
                                    case "bloquées":
                                        "Promotions bloquées";
                                    default :
                                        "Promotions terminées";
                                }
                            })()} */}

                            {id == 1 ? (
                                "Promotions lancées"
                            ) : (
                                <>
                                {id == 2 ? (
                                    "Promotions non lancées"
                                ) : (
                                    <>
                                    {id == 3 ? "Promotions bloquées" : "Promotions terminées"}
                                    </>
                                )}
                                </>
                            )}
                        </p>
                        <div className="container_card">
                            {loader ? (
                                <LoaderSpecial />
                            ) : (
                                <>
                                {aff.length > 0 ? (
                                    aff.map((item) => (
                                        <CardPromo
                                            data={item}
                                            key={item.id_promo}
                                            id={id}
                                            getInfoUser={getInfoUser}
                                            gestEtat={dispacheActivator}
                                            startUp={startUp}
                                            reloader={reloader}
                                        />
                                    ))
                                ) : (
                                    <p
                                        style={{
                                            fontSize: 20,
                                            padding: 20,
                                            color: "red",
                                        }}
                                    >
                                        Pas de résultats
                                    </p>
                                )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* info user modal */}
            <CustumModal
                title={`INFORMATION UTILISATEUR`}
                show={see}
                handleClose={handleCloseSee}
            >
                <ModalBodyContainer>
                    <Card style={{ width: '18rem' }}>
                        <Card.Body style={{background :'#E0E0E0'}}>
                        <Card.Title>Pseudo :{infoUser.pseudo}</Card.Title>
                        <Card.Text>
                            <div className="container_info_card">
                            <span className="titre_info_card">Email</span>
                            <span> : {infoUser.email}</span>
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

            {/* suppression promotion
             */}
            <CustumModal
                headColor={"#F05801"}
                title=" Êtes Vous Sûr de Vouloir Supprimer Cette Promotion"
                show={showModalConfi}
                handleClose={handleCloseModalConfi}
            >
                <ModalBodyContainer>
                    <div className="container_button">
                        <ButtonClic
                            outline
                            width="40%"
                            onClick={() => handleCloseModalConfi()}
                        >
                            Annuler
                        </ButtonClic>
                        <ButtonClic
                            bg="#5455FE"
                            width="40%"
                            onClick={() => gestEtat("del", routeUp, idUp)}
                        >
                            Valider
                        </ButtonClic>
                    </div>
                </ModalBodyContainer>
            </CustumModal>

            {/* retour suppression  */}
            <CustumModal
                title="LA PROMOTION A BIEN ÉTÉ SUPPRIMÉE"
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

            {/* bloquer modal  */}
            <CustumModal
                title=" Êtes Vous Sûr de Vouloir bloquer cette promotion"
                show={showModalBloq}
                handleClose={handleCloseModalBloq}
            >
                <ModalBodyContainer>
                    <div className="container_button">
                        <ButtonClic
                            outline
                            width="40%"
                            onClick={() => handleCloseModalBloq()}
                        >
                            Annuler
                        </ButtonClic>
                        <ButtonClic
                            bg="#5455FE"
                            width="40%"
                            onClick={() => gestEtat("bloq", routeUp, idUp)}
                        >
                            Valider
                        </ButtonClic>
                    </div>
                </ModalBodyContainer>
            </CustumModal>

            {/* retour bloquer  */}
            <CustumModal
                title="LA PROMOTION A BIEN ÉTÉ BLOQUÉE"
                show={showModalRtrBloq}
                handleClose={handleCloseModalRtrBloq}
            >
                <ModalBodyContainer>
                    <Image src={confAjtPromotion} />

                    <div style={{ padding: 10, width: "90%" }}></div>
                    <ButtonClic
                        bg="#5455FE"
                        width="40%"
                        onClick={() => handleCloseModalRtrBloq()}
                    >
                        Fermer
                    </ButtonClic>
                </ModalBodyContainer>
            </CustumModal>

            {/* débloquer modal  */}
            <CustumModal
                title=" Êtes Vous Sûr de Vouloir débloquer cette promotion"
                show={showModalDeBloq}
                handleClose={handleCloseModalDeBloq}
            >
                <ModalBodyContainer>
                    <div className="container_button">
                        <ButtonClic
                            outline
                            width="40%"
                            onClick={() => handleCloseModalDeBloq()}
                        >
                            Annuler
                        </ButtonClic>
                        <ButtonClic
                            bg="#5455FE"
                            width="40%"
                            onClick={() => gestEtat("debloq", routeUp, idUp)}
                        >
                            Valider
                        </ButtonClic>
                    </div>
                </ModalBodyContainer>
            </CustumModal>

            {/* retour bloquer  */}
            <CustumModal
                title="LA PROMOTION A BIEN ÉTÉ DEBLOQUÉE"
                show={showModalRtrDeBloq}
                handleClose={handleCloseModalRtrDeBloq}
            >
                <ModalBodyContainer>
                    <Image src={confAjtPromotion} />

                    <div style={{ padding: 10, width: "90%" }}></div>
                    <ButtonClic
                        bg="#5455FE"
                        width="40%"
                        onClick={() => handleCloseModalRtrDeBloq()}
                    >
                        Fermer
                    </ButtonClic>
                </ModalBodyContainer>
            </CustumModal>

            {/* Modal d'ajout User  */}
            <CustumModal
                title={op == 1 ? "Modifier une promotion" : "Ajouter une promotion"}
                show={ajtUserMo}
                handleClose={handleCloseAjt}
            >
                {
                    op == 1 ?
                        <ModalBodyContainer>
                            <span className="label_upload">Modifier photo</span>
                            <PreviewImage onClick={handleChooseFile}>
         <input
           type="file"
           accept="image/*"
           ref={fileInputRef}
           style={{ display: 'none' }}
           onChange={handleFileChange}
         />
         {file ? (
           <div>
            
             <img src={URL.createObjectURL(file)} alt="Prévisualisation" style={{ maxWidth :395, height :230 }} />
           </div>
         ) : (
            <img src={linkImg+file2} alt="Prévisualisation" style={{ maxWidth :395, height :230 }} />
         )}
       </PreviewImage>

                            <p style={{ width: '82%', marginTop: 15 }}>Titre</p>

                            <Input
                                placeholder="Titre"
                                width="85%"
                                height="48px"
                                type="text"
                                value={insertUp.titre}
                                onChange={(v) => { changeInsert(1, "titre", v.target.value) }}
                                style={{ marginTop: 10 }}
                            />

                            <p style={{ width: '82%' }}>Description</p>
                            <Textearea

                                width="85%"
                                height="108px"
                                value={insertUp.desc_promo}

                                onChange={(v) => { changeInsert(1, "descrip", v.target.value) }}
                            >

                            </Textearea>

                            <p style={{ width: '82%' }}>Prix</p>

                            <Input
                                placeholder="Prix"
                                width="85%"
                                height="48px"
                                type="number"
                                min="0"
                                value={insertUp.prix}
                                onChange={(v) => { changeInsert(1, "prix", v.target.value) }}
                            />
                            <p style={{ width: '82%' }}>Prix promotionnel</p>
                            <Input
                                placeholder="Prix promotionnel"
                                width="85%"
                                height="48px"
                                type="number"
                                min="0"
                                value={insertUp.pp}
                                onChange={(v) => { changeInsert(1, "pp", v.target.value) }}
                            />
                        
                            <p style={{ width: '82%' }}>Limite de stockage</p>
                            <div className='justify-content-md-center' style={{ width:"85%", height:"48px", marginBottom:"18px" }}>
                                <Input
                                    placeholder="Stock"
                                    width="70%"
                                    height="48px"
                                    type="number"
                                    min="0"
                                    value={count}
                                    onChange={(v) => { 
                                        setCount(v.target.value),
                                        changeInsert(1, "limit", v.target.value)
                                    }}
                                />
                                <Button 
                                    style={{
                                        width: "3rem",
                                        height: "100%",
                                        marginLeft: "5px"
                                    }}
                                    onClick={() => incrementCount(1)}
                                    id="button-addon1">
                                    +
                                </Button>
                                <Button
                                    style={{
                                        width: "3rem",
                                        height: "100%",
                                        marginLeft: "5px"
                                    }}
                                    onClick={() => decrementCount(1)}
                                    id="button-addon2">
                                    -
                                </Button>
                            </div>

                         <p style={{ width: '82%' }}>Adresse de réception</p>
                            <Textearea
                                placeholder="Adresse"
                                width="85%"
                                height="70px"
                                value={insertUp.adresse}
                                onChange={(v) => { changeInsert(1, "adresse", v.target.value) }}
                            >

                            </Textearea>


                            <p style={{ width: '82%' }}>Type de promotion</p>
                            <SelectList
                                width="85%"
                                height="48px"
                                onChange={(v) => { changeInsert(1, "id_p", v.target.value) }}
                                style={{ marginBottom: 10 }}
                            >

                                {
                                    typePromo.map((item) => {
                                        if (item.id_tp_promo === insertUp.id_t) {
                                            return <Option value={item.id_tp_promo}>{item.lib_tp_promo}</Option>;
                                        }
                                        return null;
                                    })
                                }
                                {
                                    typePromo.map((item) => (
                                        <Option value={item.id_tp_promo}>{item.lib_tp_promo}</Option>
                                    ))
                                }
                            </SelectList>

                            <ButtonClic bg="#5455FE" width="50%" onClick={() => ajoutPromo(1, insertUp, routeUpdatePromo)}>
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
            
             <img src={URL.createObjectURL(file)} alt="Prévisualisation" style={{ maxWidth :395, height :230 }} />
           </div>
         ) : (
           <UploadIcon/>
         )}
       </PreviewImage>

                            <p style={{ width: '82%', marginTop: 15 }}>Titre</p>
                            <Input
                                placeholder="Titre"
                                width="85%"
                                height="48px"
                                type="text"
                                onChange={(v) => { changeInsert(0, "titre", v.target.value) }}
                                style={{ marginTop: 10 }}
                            />

                            <p style={{ width: '82%' }}>Description</p>
                            <Textearea
                                placeholder="Description"
                                width="85%"
                                height="108px"

                                onChange={(v) => { changeInsert(0, "descrip", v.target.value) }}
                            >

                            </Textearea>

                            <p style={{ width: '82%' }}>Prix</p>
                            <Input
                                placeholder="Prix"
                                width="85%"
                                height="48px"
                                type="number"
                                min="0"
                                onChange={(v) => { changeInsert(0, "prix", v.target.value) }}
                            />

                            <p style={{ width: '82%' }}>Prix promotionnel</p>
                            <Input
                                placeholder="Prix promotionnel"
                                width="85%"
                                height="48px"
                                type="number"
                                min="0"
                                onChange={(v) => { changeInsert(0, "pp", v.target.value) }}
                            />

                            <p style={{ width: '82%' }}>Limite de stockage</p>
                            <div className='justify-content-md-center' style={{ width:"85%", height:"48px", marginBottom:"18px", paddingRight: "0px" }}>
                                <Input
                                    placeholder="Stock"
                                    width="70%"
                                    height="48px"
                                    type="number"
                                    min="0"
                                    value={count}
                                    onChange={(v) => { 
                                        setCount(v.target.value),
                                        changeInsert(0, "limit", v.target.value) 
                                    }}
                                />
                                <Button 
                                    style={{
                                        width: "3rem",
                                        height: "100%",
                                        marginRight: "5px",
                                        marginLeft: "5px"
                                    }}
                                    onClick={() => incrementCount(0)}
                                    id="button-addon1">
                                    +
                                </Button>
                                <Button
                                    style={{
                                        width: "3rem",
                                        height: "100%",
                                        marginRight: "0px"
                                    }}
                                    onClick={() => decrementCount(0)}
                                    id="button-addon2">
                                    -
                                </Button>
                            </div>

                            <p style={{ width: '82%' }}>Adresse de réception</p>
                            <Textearea
                                placeholder="Adresse"
                                width="85%"
                                height="70px"
                                value={insert.adresse}
                                onChange={(v) => { 
                                    setUserAddress(v.target.value),
                                    changeInsert(0, "adresse", v.target.value)
                                }}
                            >

                            </Textearea>


                            <p style={{ width: '82%' }}>Type de promotion</p>
                            <SelectList
                                width="85%"
                                height="48px"
                                onChange={(v) => { changeInsert(0, "id_p", v.target.value) }}
                                style={{ marginBottom: 10 }}
                            >
                                <Option value="">Choisir le type de promotion</Option>
                                {
                                    typePromo.map((item) => (
                                        <Option value={item.id_tp_promo}>{item.lib_tp_promo}</Option>
                                    ))
                                }


                            </SelectList>

                            <ButtonClic bg="#5455FE" width="50%" onClick={() => ajoutPromo(0, insert, routeCreatePromo)}>
                                Valider
                            </ButtonClic>

                        </ModalBodyContainer>
                }
            </CustumModal>
        </ContainerListePromo>
    );
};

export default ListePromo;
