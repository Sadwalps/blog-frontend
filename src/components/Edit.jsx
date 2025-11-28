import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
function Edit({ editdetails }) {
    const [show, setShow] = useState(false);
    const [edetails, setEdetails] = useState({
        title: editdetails?.title,
        content: editdetails?.content
    })
    console.log(edetails);

    const handleShow = () => setShow(true);
    const handleClose = () => {
        setShow(false);
        handleCancel()
    }

    const handleCancel = () => {
        setEdetails({
            title: editdetails?.title,
            content: editdetails?.content
        })
    }
    return (
        <>
            <button onClick={handleShow} className='btn btn-light rounded ' style={{ float: "right", fontWeight: "bold" }}>
                Edit Post
            </button>

            {/* modal for add blog */}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title className='text-info'>Edit post</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input value={edetails.title} onChange={(e) => setEdetails({ ...edetails, title: e.target.value })} type="text" className='form-control py-2 mt-2 bg-info rounded text-light text-center' placeholder='Title' />
                    <textarea value={edetails.content} onChange={(e) => setEdetails({ ...edetails, content: e.target.value })} name="" id="" className='form-control py-2 mt-3 bg-info rounded text-light text-center' placeholder='Content' ></textarea>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="danger" onClick={handleCancel} >
                        Cancel
                    </Button>
                    <Button variant="info" >
                        Save changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Edit