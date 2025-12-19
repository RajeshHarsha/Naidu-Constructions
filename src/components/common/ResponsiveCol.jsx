import React from 'react';
import { Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const ResponsiveCol = ({ 
  children, 
  className, 
  xs = 12,
  sm,
  md,
  lg,
  xl,
  xxl,
  padding = 'md',
  align = 'stretch',
  ...props 
}) => {
  const colClass = classNames({
    'responsive-col': true,
    [`padding-${padding}`]: true,
    [`align-${align}`]: true,
    [className]: className
  });

  return (
    <Col 
      xs={xs} 
      sm={sm} 
      md={md} 
      lg={lg} 
      xl={xl}
      xxl={xxl}
      className={colClass}
      {...props}
    >
      {children}
    </Col>
  );
};

ResponsiveCol.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  xs: PropTypes.number,
  sm: PropTypes.number,
  md: PropTypes.number,
  lg: PropTypes.number,
  xl: PropTypes.number,
  xxl: PropTypes.number,
  padding: PropTypes.oneOf(['none', 'xs', 'sm', 'md', 'lg', 'xl']),
  align: PropTypes.oneOf(['start', 'center', 'end', 'stretch', 'baseline'])
};

export default ResponsiveCol;
