import React from 'react';
import ReactDOM from 'react-dom';

class Menu extends React.Component {
    render() {
        return (
            <div className="options">
                <div className="calc-button">
                    <a onClick={this.props.changePath}><img className="calculator-img" src={require("../../img/calculator.png")} alt="calculator" title="Calculator(React)"/></a>
                </div>
                <div className="website-button">
                    <a onClick={this.props.changePath}><img className="website-img" src={require("../../img/website.png")} alt="website" title="Website(CSS)"/></a>
                </div>
            </div>
        );
    }
}

export default Menu;
