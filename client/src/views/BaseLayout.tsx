import { ReactNode, useState } from "react";
import { Button, Navbar, Nav, Container } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CreateSessionDialog } from "./CreateSessionDialog";
import "../styles/navbar.css";

interface BaseLayoutProps {
  children: ReactNode;
}

const BaseLayout: React.FC<BaseLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const isHomePage = location.pathname === "/";

  return (
    <div className="layout">
      {/* Modern Navbar */}
      <Navbar sticky="top" expand="lg" className="navbar-custom">
        <Container fluid className="navbar-container">
          <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
            <span className="brand-logo">📚</span>
            <span className="brand-text">UMS</span>
          </Navbar.Brand>

          {/* Show navigation for home page */}
          {isHomePage && (
            <>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto navbar-nav-custom">
                  <Nav.Link href="#home" className="nav-link-custom">Home</Nav.Link>
                  <Nav.Link href="#about" className="nav-link-custom">About</Nav.Link>
                  <Nav.Link href="#departments" className="nav-link-custom">Departments</Nav.Link>
                  <Nav.Link href="#contact" className="nav-link-custom">Contact</Nav.Link>
                  <div className="navbar-buttons">
                    <Button 
                      variant="outline-primary" 
                      className="btn-navbar"
                      onClick={() => navigate("/login")}
                    >
                      Login
                    </Button>
                    <Button 
                      variant="primary" 
                      className="btn-navbar btn-register"
                      onClick={() => navigate("/register")}
                    >
                      Register
                    </Button>
                  </div>
                </Nav>
              </Navbar.Collapse>
            </>
          )}

          {/* Show session buttons for non-home pages */}
          {!isHomePage && (
            <Nav className="ms-auto">
              <Button variant="outline-secondary" className="me-2" onClick={() => navigate("/sessions")}>
                Sessions
              </Button>
              <Button variant="success" className="text-white" onClick={() => setIsCreateDialogOpen(true)}>
                Create
              </Button>
            </Nav>
          )}
        </Container>
      </Navbar>

      {/* Main Content */}
      <main id="content" className={isHomePage ? "" : "main-content"}>
        {children}
      </main>

      <CreateSessionDialog open={isCreateDialogOpen} setOpen={setIsCreateDialogOpen} />
    </div>
  );
};

export default BaseLayout;
