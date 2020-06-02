import React from 'react';
import ReactDOM from 'react-dom';

class Menu extends React.Component {
    render() {
        return (
            <div className="calc-button">
                <div>
                    <a onClick={this.props.changePath}><img src={require("../../img/calculator.png")} alt="calculator" title="Calculator"/></a>
                </div>
            </div>
        );
    }
}

export default Menu;
