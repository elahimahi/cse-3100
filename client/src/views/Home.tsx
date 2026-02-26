import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../styles/home.css';

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="hero-content">
            <h1 className="hero-title">University Management System</h1>
            <p className="hero-subtitle">
              Transform your campus experience with our comprehensive digital management platform. 
              Streamline administrative tasks, enhance learning outcomes, and connect your academic community.
            </p>
            <div className="hero-buttons">
              <Button 
                className="btn-primary btn-lg me-3 hero-btn"
                onClick={() => window.location.href = '/login'}
              >
                Student Portal
              </Button>
              <Button 
                className="btn-outline-primary btn-lg hero-btn"
                onClick={() => window.location.href = '/admin'}
              >
                Admin Portal
              </Button>
            </div>
          </Col>
          <Col lg={6} className="hero-image">
            <div className="placeholder-illustration">
              <svg viewBox="0 0 400 400" className="hero-svg">
                <rect width="400" height="400" fill="#f8f9ff" rx="20" />
                <circle cx="200" cy="150" r="50" fill="#0d6efd" opacity="0.1" />
                <rect x="120" y="220" width="160" height="20" fill="#0d6efd" opacity="0.2" rx="10" />
                <rect x="100" y="260" width="200" height="15" fill="#0d6efd" opacity="0.15" rx="7" />
                <circle cx="80" cy="100" r="30" fill="#0d6efd" opacity="0.08" />
                <circle cx="320" cy="280" r="40" fill="#0d6efd" opacity="0.1" />
              </svg>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

// Feature Card Component
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h5 className="feature-title">{title}</h5>
      <p className="feature-description">{description}</p>
    </div>
  );
};

// Features Section Component
const FeaturesSection = () => {
  const features = [
    {
      icon: '👥',
      title: 'Student Management',
      description: 'Manage student profiles, enrollment, and academic records efficiently.',
    },
    {
      icon: '👨‍🏫',
      title: 'Teacher Management',
      description: 'Handle faculty information, schedules, and departmental assignments.',
    },
    {
      icon: '📚',
      title: 'Course Registration',
      description: 'Seamless course selection and registration process for students.',
    },
    {
      icon: '✓',
      title: 'Attendance Tracking',
      description: 'Real-time attendance monitoring and reporting system.',
    },
    {
      icon: '📊',
      title: 'Result Publishing',
      description: 'Publish and manage student grades and examination results.',
    },
    {
      icon: '💳',
      title: 'Fee Management',
      description: 'Complete fee collection, invoicing, and payment processing.',
    },
  ];

  return (
    <section className="features-section">
      <Container>
        <div className="section-header">
          <h2 className="section-title">Our Features</h2>
          <p className="section-subtitle">
            Everything you need to manage your university efficiently
          </p>
        </div>
        <Row className="features-grid g-4">
          {features.map((feature, index) => (
            <Col key={index} lg={4} md={6} xs={12}>
              <FeatureCard {...feature} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

// Statistics Component
interface StatCardProps {
  number: string;
  label: string;
}

const StatCard = ({ number, label }: StatCardProps) => {
  return (
    <div className="stat-card">
      <div className="stat-number">{number}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const StatisticsSection = () => {
  const stats = [
    { number: '2,500+', label: 'Total Students' },
    { number: '250+', label: 'Faculty Members' },
    { number: '12', label: 'Departments' },
    { number: '500+', label: 'Running Courses' },
  ];

  return (
    <section className="statistics-section">
      <Container>
        <Row className="statistics-grid g-4">
          {stats.map((stat, index) => (
            <Col key={index} lg={3} md={6} xs={12}>
              <StatCard {...stat} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

// Testimonial Component
interface TestimonialProps {
  name: string;
  role: string;
  message: string;
  avatar: string;
}

const TestimonialCard = ({ name, role, message, avatar }: TestimonialProps) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-quote">"{message}"</div>
      <div className="testimonial-author">
        <div className="avatar">{avatar}</div>
        <div className="author-info">
          <div className="author-name">{name}</div>
          <div className="author-role">{role}</div>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Student',
      message: 'The UMS platform made managing my courses and tracking grades incredibly easy. Highly recommended!',
      avatar: '👩‍🎓',
    },
    {
      name: 'Dr. Ahmed Khan',
      role: 'Professor',
      message: 'Attendance tracking and result publishing has never been this streamlined. Excellent system!',
      avatar: '👨‍🏫',
    },
    {
      name: 'Maria Rodriguez',
      role: 'Administrator',
      message: 'The admin panel is intuitive and powerful. Managing the entire university is now much faster.',
      avatar: '👩‍💼',
    },
  ];

  return (
    <section className="testimonials-section">
      <Container>
        <div className="section-header">
          <h2 className="section-title">What Users Say</h2>
          <p className="section-subtitle">
            Trusted by students, teachers, and administrators worldwide
          </p>
        </div>
        <Row className="testimonials-grid g-4">
          {testimonials.map((testimonial, index) => (
            <Col key={index} lg={4} md={6} xs={12}>
              <TestimonialCard {...testimonial} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row>
          <Col lg={3} md={6} xs={12} className="footer-col">
            <h5 className="footer-heading">UMS</h5>
            <p className="footer-text">
              Your comprehensive university management solution for the digital age.
            </p>
          </Col>
          <Col lg={3} md={6} xs={12} className="footer-col">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="#about">About</a></li>
              <li><a href="#departments">Departments</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </Col>
          <Col lg={3} md={6} xs={12} className="footer-col">
            <h5 className="footer-heading">Contact</h5>
            <p className="footer-text">
              Email: info@ums.edu<br />
              Phone: +1 (555) 123-4567<br />
              Address: University Campus
            </p>
          </Col>
          <Col lg={3} md={6} xs={12} className="footer-col">
            <h5 className="footer-heading">Follow Us</h5>
            <div className="social-links">
              <a href="#facebook" className="social-link">f</a>
              <a href="#twitter" className="social-link">𝕏</a>
              <a href="#linkedin" className="social-link">in</a>
              <a href="#instagram" className="social-link">📷</a>
            </div>
          </Col>
        </Row>
        <Row>
          <Col xs={12} className="footer-bottom">
            <p className="copyright">
              &copy; 2024 University Management System. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

// Main Home Component
export default function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <FeaturesSection />
      <StatisticsSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
