import React from "react";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { CRUD } from "../../components/mesFonction/GeneralesMethodes";

import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";

import LoaderSpecial from "../../components/loader/LoaderSpecial";

const AjoutJeux = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [showLance, setShowLance] = useState(false);
  const handleCloseLance = () => setShowLance(false);
  const handleShowLance = () => setShowLance(true);

  const [showSup, setShowSup] = useState(false);
  const handleCloseSup = () => setShowSup(false);
  const handleShowSup = () => setShowSup(true);

  const [showUpd, setShowUpd] = useState(false);
  const handleCloseUpd = () => setShowUpd(false);
  const handleShowUpd = () => setShowUpd(true);

  const [loading, setLoading] = useState(true);

  const data_jeu = {
    gain: "",
    desc_jeu: "",
    nbre_gagnant: "",
    etat_jeu: false,
    statut: true,
  };
  const [infoJeu, setInfoJeu] = useState(data_jeu);
  const [mesJeux, setMesJeux] = useState([]);
  const [idJeu, setIdJeu] = useState("");
  const [etatJeu, setEtatJeu] = useState(false);

  // les lien
  const lienLancementJeu = "promofans/lancer_jeu";
  const lienAjoutJeu = "promofans/jeux";
  const lienModificationJeu = "promofans/modification_jeu";
  const lienSuppressionJeu = "promofans/suppression_jeu";

  //fonction d'ajout de jeu
  const addJeu = (donnee, lienAjoutJeu) => {
    setLoading(true);
    CRUD.AjoutAll(donnee, lienAjoutJeu)
      .then((retour) => {
        toast.success(retour, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
        setInfoJeu(data_jeu);
        handleClose();
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
        handleClose();
      });
  };

  //recuperation id jeu
  const getIdJeu = (id) => {
    setIdJeu(id);
    handleShowSup();
  };

  //recuperation etat jeu
  const getEtatJeu = (id, etatJeu) => {
    setIdJeu(id);
    setEtatJeu(etatJeu);
    handleShowLance();
  };

  const getAllInfoJeu = (id, descrip, gain, nbre) => {
    setIdJeu(id);
    setInfoJeu({
      ...infoJeu,
      gain,
      desc_jeu: descrip,
      nbre_gagnant: nbre,
    });
    handleShowUpd();
  };
  //lancement de jeu
  const lancement = () => {
    setLoading(true);
    CRUD.LancerJeu(idJeu, etatJeu, lienLancementJeu)
      .then((jeu) => {
        handleCloseLance();
        toast.success(jeu.message, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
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
        handleCloseSup();
        toast.success(jeu, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });
  };
  const modificationJeu = () => {
    setLoading(true);
    CRUD.UpdateAll(idJeu, infoJeu, lienModificationJeu)
      .then((jeu) => {
        handleCloseUpd();
        toast.success(jeu, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setInfoJeu(data_jeu);
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });
  };
  useEffect(() => {
    //fonction de recuperation de jeu

    CRUD.AllJeu()
      .then((data) => {
        setMesJeux(data);
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });
  }, [loading]);
  const jeu_lancer = mesJeux.filter((jeu) => jeu.etat_jeu);
  // console.log("det",heureDebEtFin)
  return (
    <div className="w-100 d-flex flex-column justify-content-end p-4">
      <div className="w-100 d-flex flex-row justify-content-end p-4">
        <Button variant="success" onClick={handleShow}>
          Ajouter un jeu
        </Button>{" "}
      </div>
      {loading ? (
        <LoaderSpecial />
      ) : (
        <>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>description de jeu</th>
                <th>Gain</th>
                <th>Nombre de gagnant</th>

                <th colSpan={3} style={{ textAlign: "center" }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {mesJeux.map((j, index) => {
                const {
                  id_jeu,
                  desc_jeu,
                  gain,
                  nbre_gagnant,
                  etat_jeu,
                  statut,
                  date_deb,
                  date_fin,
                } = j;
                return (
                  <tr key={index}>
                    <td>{id_jeu}</td>
                    <td>{desc_jeu}</td>
                    <td>{gain}</td>
                    <td>{nbre_gagnant}</td>

                    <td colSpan={3} style={{ textAlign: "center" }}>
                      {!etat_jeu ? (
                        <Button
                          variant="success"
                          onClick={() => getEtatJeu(id_jeu, !etat_jeu)}
                        >
                          Lancer
                        </Button>
                      ) : (
                        ""
                      )}{" "}
                      <Button
                        variant="warning"
                        onClick={() =>
                          getAllInfoJeu(id_jeu, desc_jeu, gain, nbre_gagnant)
                        }
                      >
                        Modifier
                      </Button>{" "}
                      <Button variant="danger" onClick={() => getIdJeu(id_jeu)}>
                        Supprimer
                      </Button>{" "}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src="holder.js/100px180?text=Image cap" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush">
              <ListGroup.Item>Cras justo odio</ListGroup.Item>
              <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
              <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
            </ListGroup>
            <Card.Body>
              <Card.Link href="#">Card Link</Card.Link>
              <Card.Link href="#">Another Link</Card.Link>
            </Card.Body>
          </Card>
        </>
      )}
      {/* Modal d'ajout de jeu */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton style={{ backgroundColor: "white" }}>
          <Modal.Title>Ajout de jeux</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "white" }}>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Gain</Form.Label>
              <Form.Control
                type="number"
                placeholder="Gain"
                autoFocus
                min={1}
                value={infoJeu.gain}
                onChange={(e) =>
                  setInfoJeu({ ...infoJeu, gain: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Nombre de gagnant</Form.Label>
              <Form.Control
                type="number"
                placeholder="nombre de gagnant"
                min={1}
                value={infoJeu.nbre_gagnant}
                onChange={(e) =>
                  setInfoJeu({ ...infoJeu, nbre_gagnant: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={infoJeu.desc_jeu}
                onChange={(e) =>
                  setInfoJeu({ ...infoJeu, desc_jeu: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "white" }}>
          <Button variant="warning" onClick={handleClose}>
            Fermer
          </Button>
          <Button
            variant="success"
            onClick={() => addJeu(infoJeu, lienAjoutJeu)}
          >
            Ajouter
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal de lancement ou d'arret de jeu */}
      <Modal show={showLance} onHide={handleCloseLance} animation={false}>
        <Modal.Header closeButton style={{ backgroundColor: "white" }}>
          <Modal.Title>Lancement du jeu</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "white" }}>
          Etes vous sur de vouloir lancer le jeu?
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "white" }}>
          <Button variant="warning" onClick={handleCloseLance}>
            Fermer
          </Button>
          <Button variant="success" onClick={() => lancement()}>
            Lancer
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal de suppression de jeu*/}
      <Modal show={showSup} onHide={handleCloseSup} animation={false}>
        <Modal.Header closeButton style={{ backgroundColor: "white" }}>
          <Modal.Title>Suppression de jeu</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "white" }}>
          Etes vous sur de vouloir supprimer le jeu?
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "white" }}>
          <Button variant="warning" onClick={handleCloseSup}>
            Fermer
          </Button>
          <Button variant="success" onClick={() => supprimerJeu()}>
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal d'ajout de jeu */}
      <Modal show={showUpd} onHide={handleCloseUpd}>
        <Modal.Header closeButton style={{ backgroundColor: "white" }}>
          <Modal.Title>Modification de jeu</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "white" }}>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Gain</Form.Label>
              <Form.Control
                type="number"
                placeholder="Gain"
                autoFocus
                min={1}
                value={infoJeu.gain}
                onChange={(e) =>
                  setInfoJeu({ ...infoJeu, gain: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Nombre de gagnant</Form.Label>
              <Form.Control
                type="number"
                placeholder="nombre de gagnant"
                min={1}
                value={infoJeu.nbre_gagnant}
                onChange={(e) =>
                  setInfoJeu({ ...infoJeu, nbre_gagnant: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={infoJeu.desc_jeu}
                onChange={(e) =>
                  setInfoJeu({ ...infoJeu, desc_jeu: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "white" }}>
          <Button variant="warning" onClick={handleCloseUpd}>
            Fermer
          </Button>
          <Button variant="success" onClick={() => modificationJeu()}>
            Modification
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AjoutJeux;
