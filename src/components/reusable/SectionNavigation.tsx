import React, { useState, useEffect, useCallback } from 'react';
import { Button, Menu } from 'antd';
import { UpOutlined } from '@ant-design/icons';
import './SectionNavigation.css';

interface Section {
  id: string;
  title: string;
}

const sections: Section[] = [
  { id: 'landing', title: 'Accueil' },
  { id: 'about', title: 'À propos' },
  { id: 'experience', title: 'Expérience' },
  { id: 'education', title: 'Éducation' },
  { id: 'projects', title: 'Projets' },
  { id: 'blog', title: 'Blog' }
];

const SectionNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('landing');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll events to update active section and show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      // Show scroll to top button when scrolled down
      setShowScrollTop(window.scrollY > 300);
      
      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const element = document.getElementById(section.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  // Scroll to top of page
  const scrollToTop = useCallback(() => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip if user is typing in an input or textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case 'Home':
          e.preventDefault();
          scrollToSection('landing');
          break;
        case 'End':
          e.preventDefault();
          scrollToSection('blog');
          break;
        case 'PageUp':
          e.preventDefault();
          const currentIndexUp = sections.findIndex(s => s.id === activeSection);
          if (currentIndexUp > 0) {
            scrollToSection(sections[currentIndexUp - 1].id);
          }
          break;
        case 'PageDown':
          e.preventDefault();
          const currentIndexDown = sections.findIndex(s => s.id === activeSection);
          if (currentIndexDown < sections.length - 1) {
            scrollToSection(sections[currentIndexDown + 1].id);
          }
          break;
        case 't':
        case 'T':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            scrollToTop();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, scrollToSection, scrollToTop]);

  // Create menu items for Ant Design Menu component
  const menuItems = sections.map((section) => ({
    key: section.id,
    label: section.title,
    onClick: () => scrollToSection(section.id)
  }));

  return (
    <>
      {/* Desktop Navigation */}
      <div className="section-nav-desktop">
        <Menu 
          mode="horizontal" 
          selectedKeys={[activeSection]}
          items={menuItems}
          className="section-nav-menu"
        />
      </div>

      {/* Mobile Navigation */}
      <div className="section-nav-mobile">
        <Menu 
          mode="horizontal" 
          selectedKeys={[activeSection]}
          items={menuItems}
          className="section-nav-menu"
        />
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          type="primary"
          shape="circle"
          icon={<UpOutlined />}
          onClick={scrollToTop}
          className="scroll-to-top-button"
          aria-label="Retour en haut"
        />
      )}
    </>
  );
};

export default SectionNavigation;