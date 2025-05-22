import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Icon } from '@iconify/react';
import githubIcon from '@iconify-icons/logos/github';
import linkedinIcon from '@iconify-icons/logos/linkedin';
import './Footer.css';
import Badge from 'react-bootstrap/Badge';

export const Footer = () => {
    return (
        <footer className="custom-footer">
            <Container fluid>
                <Row>
                    <Col md={6} className="footer-social-links">
                        <div className="social-links" >
                            <a href="https://github.com/jtimm-gicw" target="_blank" rel="noopener noreferrer" alt="GitHub Link">
                                <Icon icon={githubIcon} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" alt="LinkedIn Link">
                                <Icon icon={linkedinIcon} />
                            </a>
                        </div>
                    </Col>
                    <Col md={6} className="footer-badges">
                        <div className="tech-badges">
                            <Badge bg="primary" className="tech-badge" alt="HTML Badge">HTML</Badge>
                            <Badge bg="info" className="tech-badge" alt="CSS Badge">CSS</Badge>
                            <Badge bg="warning" className="tech-badge" alt="Javascript Badge">JavaScript</Badge>
                            <Badge bg="success" className="tech-badge" alt="React Badge">React</Badge>
                            <Badge bg="secondary" className="tech-badge" alt="Vite Badge">Vite</Badge>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col className="footer-text">
                        <p>© 2024 The Guild of Coders. All rights reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};
