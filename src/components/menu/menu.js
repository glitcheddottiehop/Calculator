import React from 'react';
import ReactDOM from 'react-dom';

class Menu extends React.Component {
    render() {
        return (
            <div className="calc-button">
                <a onClick={this.props.changePath}><img className="calculator-img" src={require("../../img/calculator.png")} alt="calculator" title="Calculator"/></a>
            </div>
        );
    }
}

export default Menu;
