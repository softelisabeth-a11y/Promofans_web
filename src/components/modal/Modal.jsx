//Compoments
import Modal from 'react-bootstrap/Modal';

//style
import { ModalCloser, Title } from './modalStyle';

//assets
import { X } from '../../assets/components/ImageSVG';


export default function CustumModal({ title, children, show, handleClose }) {

    const btn ={
        border : "none",
        background : "none"
    }

    const header ={
        padding: "15px"
    
    }
    const titre ={
        color: "#5455FE",
        fontFamily: "Montserrat",
        fontSize: "18px",
        fontWeight: 700,
        textAlign :'center',
        paddingTop:15,
        paddingRight:15,
    }
    const body ={
        display: "flex", 
        flexDirection: 'column', 
        alignItems : 'center' ,
         
    }
//     border-radius: 10px;
// background: #FFF;
    return (
        <Modal show={show} onHide={handleClose} backdrop="static" >
            <Modal.Header style={header}>
                <div></div>
                <Title style={titre}>
                    {title}
                </Title>
                   <button style={btn} onClick={handleClose}><X  /></button>
            </Modal.Header>
            <Modal.Body style={body}>
                {children}
            </Modal.Body>
        </Modal>
    )
}


