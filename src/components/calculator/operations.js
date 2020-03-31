import React from 'react';

//calculator operation buttons
class Operations extends React.Component {
    render() {
        return (
            <div className="operation btn btn-primary btn-lg" onClick={this.props.onClick}>{this.props.values}</div>
        );
    }
}

export default Operations;
