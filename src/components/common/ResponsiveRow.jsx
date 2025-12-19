import React from 'react';
import { Row } from 'react-bootstrap';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const ResponsiveRow = ({ 
  children, 
  className, 
  spacing = 'md',
  align = 'start',
  justify = 'start',
  noGutters = false,
  ...props 
}) => {
  const rowClass = classNames({
    'responsive-row': true,
    [`spacing-${spacing}`]: true,
    [`align-${align}`]: true,
    [`justify-${justify}`]: true,
    'no-gutters': noGutters,
    [className]: className
  });

  return (
    <Row className={rowClass} {...props}>
      {children}
    </Row>
  );
};

ResponsiveRow.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  spacing: PropTypes.oneOf(['none', 'xs', 'sm', 'md', 'lg', 'xl']),
  align: PropTypes.oneOf(['start', 'center', 'end', 'stretch', 'baseline']),
  justify: PropTypes.oneOf(['start', 'center', 'end', 'between', 'around', 'evenly']),
  noGutters: PropTypes.bool
};

export default ResponsiveRow;
