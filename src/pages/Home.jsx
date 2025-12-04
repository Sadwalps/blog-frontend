import React, { useEffect } from 'react'
import Nav from '../components/Nav'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Card from 'react-bootstrap/Card';
import { addpostAPI, deletepostAPI, getpostAPI } from '../services/allApi';
import Edit from '../components/Edit';
function Home() {
    const [show, setShow] = useState(false);
    const [postdetails, setPostdetails] = useState({
        title: "",
        content: ""
    })
    console.log(postdetails);

    const [post, setPost] = useState([])
    const [deletestatus, setDeletestatus] = useState("")
    const [updatestatus, setUpdatestatus] = useState("")
    const [addstatus, setAddstatus] = useState([])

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
            const result = await addpostAPI(reqBody)
            if (result.status == 200) {
                alert(`Post Successfully Added`)
                setAddstatus(result)
                setTimeout(() => {
                    handleClose()
                }, 1000);
            } else if (result.status == 406) {
                alert(result.response.data)
            } else {
                alert(`Something went wrong`)
            }
        }
    }

    const allpost = async () => {
        const result = await getpostAPI()
        console.log(result);
        setPost(result.data)
    }
    console.log(post);

    const handleClose = () => {
        setShow(false);
        handleCancel()
    }

    const handleDelete = async (_id) => {
        const result = await deletepostAPI(_id)
        if (result.status == 200) {
            alert(`Post deleted successfully`)
            setDeletestatus(result)
        } else {
            alert(`Something went wrong`)
        }
    }

    useEffect(() => {
        allpost()
    }, [addstatus, deletestatus, updatestatus])

    const handleShow = () => setShow(true);
    return (
        <>
            <Nav />
            <div className='Homepage d-flex justify-content-center align-items-center'>
                <button onClick={handleShow} className='btn btn-info text-light btn-lg rounded' style={{ fontWeight: "bold" }}>Add Blog</button>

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
                {post ? <div className="row">
                    {post?.map((item) => (<div className="col-md-4 p-1">
                        <Card className='rounded w-100 bg-info  text-light mt-1' >
                            <Card.Body className=''>
                                <h2 className='text-center' style={{ fontWeight: "bold" }}>{item?.title}</h2>
                                <h5 className='text-center'>{item?.content}</h5>
                                <div className='d-flex justify-content-between mt-2'>
                                    <Edit editdetails={item} setUpdatestatus={setUpdatestatus} />
                                    <button onClick={() => handleDelete(item?._id)} className='btn btn-light text-info rounded ' style={{ float: "right", fontWeight: "bold" }}>
                                        Delete Post
                                    </button>
                                </div>

                            </Card.Body>
                        </Card>
                    </div>))}
                </div> :
                    <h1 className='text-info text-center mt-5 ' style={{ fontWeight: "bold" }}>
                        No Posts added yet!!!
                    </h1>}
            </div>



        </>
    )
}

export default Home