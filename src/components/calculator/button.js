import React from 'react';

//Button with number
class Button extends React.Component {
    render() {
        return (
            <div className="button btn btn-outline-secondary" onClick={this.props.onClick}>{this.props.values}</div>
        );
    }
}

export default Button;
