import React, { useState, useEffect } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { Navbar, Nav } from 'react-bootstrap';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faSignInAlt, faUserPlus, faSignOutAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import logo from './logo3.png';
import './Navigation.css';

const apiUrl = process.env.REACT_APP_API_URL;

const Navigation = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolling, setScrolling] = useState(false);
    const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 767);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState('');
    const [userName, setUserName] = useState('');
    const history = useHistory();
    const location = useLocation();

    const handleScroll = () => {
        if (window.scrollY > 50) {
            setScrolling(true);
        } else {
            setScrolling(false);
        }
    };

    const handleResize = () => {
        setIsMobileView(window.innerWidth <= 767);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        const checkLoginStatus = async () => {
            const token = localStorage.getItem('token');
            const role = localStorage.getItem('userRole');
            setIsLoggedIn(!!token);
            setUserRole(role || '');

            if (token) {
                try {
                    const response = await axios.get(`${apiUrl}/users/profile`, {
                        headers: { 'x-auth-token': token }
                    });
                    setUserName(`${response.data.firstName} ${response.data.lastName}`);
                    // Determine free/paid label
                    const enrolled = await axios.get(`${apiUrl}/users/enrolledCourses`, { headers: { 'x-auth-token': token } });
                    const anyPaid = (enrolled.data || []).some(c => c.isPaid);
                    setUserRole(anyPaid ? 'Paid User' : 'Free User');
                } catch (error) {
                    console.error('Error fetching user profile:', error);
                }
            }
        };

        checkLoginStatus();
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        setIsLoggedIn(false);
        setUserRole('');
        setUserName('');
        history.push('/');
    };


    return (
        <Navbar
            variant="light"
            expand="md"
            collapseOnSelect
            expanded={menuOpen}
            onToggle={setMenuOpen}
            className={`menu ${location.pathname === '/' ? 'home-nav' : ''} ${scrolling ? 'scrolled' : ''} ${isMobileView ? 'mobile-view' : ''}`}
            fixed="top"
        >
            <Navbar.Brand as={Link} to="/">
                <img alt="" src={logo} width="30" height="30" />
                <span className="brand-text">NextEd</span>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" aria-expanded={menuOpen} />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ml-auto">
                    {location.pathname === '/' && (
                        <Nav.Link href="#sample-lessons" lang="bn">নমুনা পাঠ</Nav.Link>
                    )}
                    {isLoggedIn ? (
                        <>
                            {localStorage.getItem('userRole') === 'teacher' ? (
                                <Nav.Link as={Link} to="/teacher-dashboard" eventKey="teacher-dashboard">
                                    <FontAwesomeIcon icon={faHome} className="nav-icon" />
                                    <span className="nav-text">Dashboard</span>
                                </Nav.Link>
                            ) : (
                                <Nav.Link as={Link} to="/student-dashboard" eventKey="student-dashboard">
                                    <FontAwesomeIcon icon={faHome} className="nav-icon" />
                                    <span className="nav-text">Dashboard</span>
                                </Nav.Link>
                            )}
                            <Nav.Link onClick={handleLogout} eventKey="logout">
                                <FontAwesomeIcon icon={faSignOutAlt} className="nav-icon" />
                                <span className="nav-text">Logout</span>
                            </Nav.Link>
                            <Nav.Link as={Link} to="/profile" eventKey="profile">
                                <FontAwesomeIcon icon={faUser} className="nav-icon" />
                                <span className="nav-text">{userName || 'Profile'} {localStorage.getItem('userRole') === 'student' && userRole ? `• ${userRole}` : ''}</span>
                            </Nav.Link>
                        </>
                    ) : (
                        <>
                            <Nav.Link as={Link} to="/login" eventKey="login">
                                <FontAwesomeIcon icon={faSignInAlt} className="nav-icon" />
                                <span className="nav-text">Login</span>
                            </Nav.Link>
                            <Nav.Link as={Link} to="/signup" className="nav-signup" eventKey="signup">
                                <FontAwesomeIcon icon={faUserPlus} className="nav-icon" />
                                <span className="nav-text">Sign Up</span>
                            </Nav.Link>
                        </>
                    )}
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
};

export default Navigation;
