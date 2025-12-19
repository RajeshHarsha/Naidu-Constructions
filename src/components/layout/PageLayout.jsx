import React from 'react';
import PropTypes from 'prop-types';
import { Container } from 'react-bootstrap';
import { useResponsive } from '../../contexts/ResponsiveContext';

const PageLayout = ({ 
  children, 
  className = '', 
  fullWidth = false, 
  noPadding = false,
  id,
  style = {}
}) => {
  const { isMobile } = useResponsive();
  
  const containerClass = `page-layout ${className} ${
    fullWidth ? 'full-width' : ''
  } ${noPadding ? 'no-padding' : ''} ${
    isMobile ? 'mobile' : 'desktop'
  }`;

  return (
    <div className={containerClass} id={id} style={style}>
      {fullWidth ? (
        children
      ) : (
        <Container>
          {children}
        </Container>
      )}
    </div>
  );
};

PageLayout.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  fullWidth: PropTypes.bool,
  noPadding: PropTypes.bool,
  id: PropTypes.string,
  style: PropTypes.object
};

export default PageLayout;
