import { Container, Navbar, Nav } from "react-bootstrap"
import { Link } from "react-router-dom";

const MainNav=()=>{
    return(
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
            <Navbar.Brand as={Link} to="/">FlexiCover</Navbar.Brand>          
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
           
           {/* The Nav component handles the alignment of your links */}
            <Nav className="me-auto">
                <Nav.Link as={Link} to="/">DashBoard</Nav.Link>
                <Nav.Link as={Link} to="/policy">Policy</Nav.Link>
                <Nav.Link as={Link} to="/history">Work History</Nav.Link>

            </Nav>
            </Navbar.Collapse>
            
          </Container>
        </Navbar>
    )
}

export default MainNav;