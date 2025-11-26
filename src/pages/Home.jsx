import React, { useEffect } from 'react'
import Nav from '../components/Nav'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Card from 'react-bootstrap/Card';
import { addpostAPI, getpostAPI } from '../services/allApi';
function Home() {
    const [show, setShow] = useState(false);
    const [postdetails, setPostdetails] = useState({
        title: "",
        content: ""
    })
    console.log(postdetails);

    const [datas, setDatas] = useState([])

    const handleCancel = () => {
        setPostdetails({
            title: "",
            content: ""
        })
    }

    const handleAdd = async () => {
        const { title, content } = postdetails
        console.log(title, content);
        if (!title || !content) {
            alert(`Fill the form completely`)
        } else {
            const reqBody = new FormData()
            reqBody.append("title", title)
            reqBody.append("content", content)
            const result = await addpostAPI(reqBody )
            if (result.status == 200) {
                alert(`Post Successfully Added`)
            } else if (result.status == 406) {
                alert(result.response.data)
            } else {
                alert(`Something went wrong`)
            }
        }

    }

    const getpost = async()=>{
        const result = await getpostAPI()
        if(result.status ==200){
            setDatas(result.data)
            console.log(result.data);
            
        }else{
            console.log(`Something went wrong`);
            
        }
    }
useEffect(()=>{
    getpost()
})



    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <Nav />
            <div className='Homepage d-flex justify-content-center align-items-center'>
                <button onClick={handleShow} className='btn btn-primary btn-lg rounded'>Add Blog</button>

                {/* modal for add blog */}
                <Modal show={show} onHide={handleClose}>
                    <Modal.Header closeButton>
                        <Modal.Title className='text-info'>Add Post</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <input value={postdetails.title} onChange={(e) => setPostdetails({ ...postdetails, title: e.target.value })} type="text" className='form-control py-2 mt-2 bg-info rounded text-light text-center' placeholder='Title' />
                        <textarea value={postdetails.content} onChange={(e) => setPostdetails({ ...postdetails, content: e.target.value })} name="" id="" className='form-control py-2 mt-3 bg-info rounded text-light text-center' placeholder='Content' ></textarea>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="danger" onClick={handleCancel}>
                            Cancel
                        </Button>
                        <Button variant="info" onClick={handleAdd}>
                            Add Post
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>

            {/* Added Post */}
            <div className='container-fluid pt-5 pb-5' >
                <h1 className='text-center text-info mb-4' style={{ fontWeight: "bold" }}> Added Posts</h1>
                <div className="row">
                    <div className="col-md-4 p-1">
                        <Card className='rounded w-100 bg-info  text-light' >
                            <Card.Body>
                                <h2 className='text-center' style={{ fontWeight: "bold" }}>Title</h2>
                                <h5 className='text-center'>content</h5>
                            </Card.Body>
                        </Card>
                    </div>
                    <div className="col-md-4"></div>
                    <div className="col-md-4"></div>
                </div>
            </div>

        </>
    )
}

export default Home