import Nav from 'react-bootstrap/Nav';
import './Sidebar.css';

function Sidebar() {
    return (
        <Nav defaultActiveKey="/" className="sidebar flex-column">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/weather">Weather</Nav.Link>
            <Nav.Link href="/attractions">Attractions</Nav.Link>
            <Nav.Link href="/facts">Interesting Facts</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
        </Nav>
    );
}

export default Sidebar;