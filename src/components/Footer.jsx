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
                        <div className="social-links">
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                                <Icon icon={githubIcon} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                <Icon icon={linkedinIcon} />
                            </a>
                        </div>
                    </Col>
                    <Col md={6} className="footer-badges">
                        <div className="tech-badges">
                            <Badge bg="primary" className="tech-badge">HTML</Badge>
                            <Badge bg="info" className="tech-badge">CSS</Badge>
                            <Badge bg="warning" className="tech-badge">JavaScript</Badge>
                            <Badge bg="success" className="tech-badge">React</Badge>
                            <Badge bg="secondary" className="tech-badge">Vite</Badge>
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
