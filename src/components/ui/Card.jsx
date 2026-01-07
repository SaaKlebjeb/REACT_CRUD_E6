import PropTypes from 'prop-types';

const Card = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-4 border-b border-gray-100 ${className}`} {...props}>{children}</div>
);

const CardBody = ({ children, className = '', ...props }) => (
  <div className={`p-6 ${className}`} {...props}>{children}</div>
);

Card.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node
};

Card.defaultProps = {
  className: ''
};

Card.Header = CardHeader;
Card.Body = CardBody;

CardHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};

CardHeader.defaultProps = { className: '' };

CardBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};

CardBody.defaultProps = { className: '' };

export default Card;