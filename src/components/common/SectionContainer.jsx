import React from 'react';
import { Container } from 'react-bootstrap';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const SectionContainer = ({ 
  children, 
  className, 
  fullWidth = false, 
  noPadding = false,
  id,
  style = {}
}) => {
  const containerClass = classNames({
    'section-container': true,
    'full-width': fullWidth,
    'no-padding': noPadding,
    [className]: className
  });

  return (
    <div className={containerClass} id={id} style={style}>
      <Container>
        {children}
      </Container>
    </div>
  );
};

SectionContainer.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  fullWidth: PropTypes.bool,
  noPadding: PropTypes.bool,
  id: PropTypes.string,
  style: PropTypes.object
};

export default SectionContainer;
