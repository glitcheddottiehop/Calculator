import React from 'react';
import ReactDOM from 'react-dom';
// import PropTypes from 'prop-types';
import './index.css';


class Calculator extends React.Component {


    constructor(props) {
        super(props);
        this.state = {
            result: 0
        };
    }

    changeResult() {
        /*let sum = 1;
        this.setState({
            result: sum
        });*/
        
    }

    render() {

        return (
            <div className="calculator" >
            	<Window value={this.state.result} />
            	<Button result={this.changeResult()}/>
            	<Operations />
            </div>
        );
    }
}

class Window extends React.Component {

    render() {
    	// let value =  + 1;
        return (
            <input className="window form-control" disabled value={this.props.value}/>
        );
    }
}

class Button extends React.Component {
    lol() {
        console.log('sdfs');
    }

    render() {
        return (
            <div className="row">
            <div className="button btn btn-outline-primary" value="1" onClick={() => this.lol()}>1</div>
            <div className="button btn btn-outline-primary" value="2">2</div>
            <div className="button btn btn-outline-primary" value="3">3</div>
            <div className="button btn btn-outline-primary" value="4">4</div>
            <div className="button btn btn-outline-primary" value="5">5</div>
            <div className="button btn btn-outline-primary" value="6">6</div>
            <div className="button btn btn-outline-primary" value="7">7</div>
            <div className="button btn btn-outline-primary" value="8">8</div>
            <div className="button btn btn-outline-primary" value="9">9</div>
            </div>
        );
    }
}

class Operations extends React.Component {

    render() {
        return (
            <div className="operations">
            <div className="oper btn btn-primary btn-lg">+</div>
            <div className="oper btn btn-primary btn-lg">-</div>
            <div className="oper btn btn-primary btn-lg">/</div>
            <div className="oper btn btn-primary btn-lg">*</div>
            </div>
        );
    }
}


ReactDOM.render(
    <Calculator />,
    document.getElementById('root')
);