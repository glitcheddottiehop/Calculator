import React from 'react';
import ReactDOM from 'react-dom';
// import PropTypes from 'prop-types';
import './index.css';
import Login from '../src/login'
// import {BrowserRouter, Route, Switch} from "react-router-dom";



//the main component
class Calculator extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            result: '',
            numbers: [
                {id: 1, value: 1},
                {id: 2, value: 2},
                {id: 3, value: 3},
                {id: 4, value: 4},
                {id: 5, value: 5},
                {id: 6, value: 6},
                {id: 7, value: 7},
                {id: 8, value: 8},
                {id: 9, value: 9},
                {id: 0, value: 0}
            ],
            operations: [
                {id: 1, operation: '+'},
                {id: 2, operation: '-'},
                {id: 3, operation: '/'},
                {id: 4, operation: '*'}
            ],
        };
    }

    //displays value of pressed buttons
    changeResult(id) {
        this.setState({
            result: this.state.result + `${id}`
        });
    }

    renderButton() {
        let copied = [...this.state.numbers];
        copied.pop();
        return (
            //Foreach-like thing, because you can't use foreach in a React (also you always have to add a "key")
            <div>
                {copied.map(number => (<Button onClick={() => this.changeResult(number.id)} key={number.id} values={number.value}/>))}
            </div>
        )
    }

    renderOptions() {
        return (
            <div>
                {this.state.operations.map(operation => (
                    <Operations onClick={() => this.changeResult(operation.operation)} key={operation.id} values={operation.operation}/>
                ))}
            </div>
        )
    }

    //Can I find a better solution?
    getResult() {
        let result = this.state.result;
        if (result.includes("+")) {
            let index = result.indexOf("+");
            let firstNumber = result.slice(0, index);
            let secondNumber = result.slice(index + 1);
            this.setState({
                result: parseInt(firstNumber) + parseInt(secondNumber)
            });
        } else if (result.includes("-")) {
            let index = result.indexOf("-");
            let firstNumber = result.slice(0, index);
            let secondNumber = result.slice(index + 1);
            this.setState({
                result: parseInt(firstNumber) - parseInt(secondNumber)
            });
        } else if (result.includes("/")) {
            let index = result.indexOf("/");
            let firstNumber = result.slice(0, index);
            let secondNumber = result.slice(index + 1);
            this.setState({
                result: parseInt(firstNumber) / parseInt(secondNumber)
            });
        } else if (result.includes("*")) {
            let index = result.indexOf("*");
            let firstNumber = result.slice(0, index);
            let secondNumber = result.slice(index + 1);
            this.setState({
                result: parseInt(firstNumber) * parseInt(secondNumber)
            });
        }
    }

    //renders whole calculator
    render() {
        return (
            <div className="calculator">
                <Window value={this.state.result}/>
                <div className="row">
                    {this.renderButton()}
                    <div
                        className="button btn btn-outline-secondary zero"
                        onClick={() => this.changeResult(this.state.numbers[9].value)}>
                        {this.state.numbers[9].value}
                    </div>
                </div>
                <div className="operations">
                    {this.renderOptions()}
                    <div className="operation btn-lg btn btn-danger" id="disabled" onClick={() => this.setState({result: ''})}>Del</div>
                    <div className="operation btn-lg btn btn-success" onClick={() => this.getResult()}>Enter</div>
                </div>
            </div>
        );
    }
}

class Window extends React.Component {
    classFunction() {
        console.log('Sum changed');
    }

    render() {
        return (
            <input className="window form-control" disabled value={this.props.value} placeholder="0" onChange={this.classFunction()}/>
        );
    }
}

class Button extends React.Component {
    render() {
        return (
            <div className="button btn btn-outline-secondary" onClick={this.props.onClick}>{this.props.values}</div>
        );
    }
}

class Operations extends React.Component {
    render() {
        return (
            <div className="operation btn btn-primary btn-lg" onClick={this.props.onClick}>{this.props.values}</div>
        );
    }
}

// ReactDOM.render(
//     <Calculator/>,
//     document.getElementById('root2')
// );

export default Calculator;