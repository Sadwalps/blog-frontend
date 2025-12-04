import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { editpostAPI } from '../services/allApi';
function Edit({ editdetails, setUpdatestatus }) {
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

    const handleUpdate = async () => {
        const { title, content } = edetails
        console.log(title, content);
        if (!title || !content) {
            alert(`Fill the form completely`)
        } else {
            const reqBody = new FormData()
            reqBody.append("title", title)
            reqBody.append("content", content)
            const result = await editpostAPI(editdetails._id, reqBody)
            console.log(result);

            if (result.status == 200) {
                alert(`Post successfully updated`)
                setUpdatestatus(result)
                setTimeout(() => {
                    handleClose()
                }, 2000);
            } else {
                alert(`Something went wrong`)
            }
        }
    }
    return (
        <>
            <button onClick={handleShow} className='btn btn-light text-info rounded ' style={{ float: "right", fontWeight: "bold" }}>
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
                    <Button variant="info" onClick={handleUpdate}>
                        Save changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Edit