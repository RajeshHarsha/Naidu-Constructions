import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { useResponsive } from '../../contexts/ResponsiveContext';
import PageLayout from './PageLayout';

const ResponsiveSection = ({
  children,
  className = '',
  id,
  title,
  subtitle,
  description,
  fullWidth = false,
  noPadding = false,
  background = 'light',
  style = {},
  containerStyle = {},
  titleClass = '',
  subtitleClass = '',
  descriptionClass = '',
  contentClass = ''
}) => {
  const { isMobile } = useResponsive();

  const sectionClass = classNames('section', className, {
    'section-light': background === 'light',
    'section-dark': background === 'dark',
    'section-primary': background === 'primary',
    'section-secondary': background === 'secondary',
    'section-full-width': fullWidth,
    'no-padding': noPadding,
    'mobile': isMobile,
    'desktop': !isMobile
  });

  return (
    <section className={sectionClass} id={id} style={style}>
      <PageLayout 
        fullWidth={fullWidth} 
        noPadding={noPadding}
        style={containerStyle}
      >
        {(title || subtitle || description) && (
          <div className="section-header">
            {subtitle && (
              <h3 className={`section-subtitle ${subtitleClass}`}>
                {subtitle}
              </h3>
            )}
            {title && (
              <h2 className={`section-title ${titleClass}`}>
                {title}
              </h2>
            )}
            {description && (
              <p className={`section-description ${descriptionClass}`}>
                {description}
              </p>
            )}
          </div>
        )}
        
        <div className={`section-content ${contentClass}`}>
          {children}
        </div>
      </PageLayout>
    </section>
  );
};

ResponsiveSection.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  id: PropTypes.string,
  title: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node
  ]),
  subtitle: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node
  ]),
  description: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node
  ]),
  fullWidth: PropTypes.bool,
  noPadding: PropTypes.bool,
  background: PropTypes.oneOf(['light', 'dark', 'primary', 'secondary']),
  style: PropTypes.object,
  containerStyle: PropTypes.object,
  titleClass: PropTypes.string,
  subtitleClass: PropTypes.string,
  descriptionClass: PropTypes.string,
  contentClass: PropTypes.string
};

export default ResponsiveSection;
