import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
function Nav() {
  return (
   <>
   <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://tse4.mm.bing.net/th/id/OIP.Y7MiUabKdjtC0jzSuVfEQgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
          
          </Navbar.Brand>
           <h2 className='text-info' style={{float:"right", fontWeight:"bold"}}>Blog</h2>
        </Container>
      </Navbar>
   </>
  )
}

export default Nav