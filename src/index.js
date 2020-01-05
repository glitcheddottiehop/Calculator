import React from 'react';
import ReactDOM from 'react-dom';
// import PropTypes from 'prop-types';
import './index.css';


class Calculator extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            result: 0,
            numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
        };
    }

    changeResult(){
        this.setState({
        	result: 55
        });
    }

    renderButton(i) {
        return (
            <Button onClick={() => this.changeResult()} values={this.state.numbers[i]}/>
        );
    }

    render() {
        return (
            <div className="calculator" >
            	<Window value={this.state.result} />
            	<div className="row">
          			{this.renderButton(0)}
          			{this.renderButton(1)}
          			{this.renderButton(2)}
          			{this.renderButton(3)}
          			{this.renderButton(4)}
          			{this.renderButton(5)}
          			{this.renderButton(6)}
          			{this.renderButton(7)}
          			{this.renderButton(8)}
          			<div 
          			className="button btn btn-outline-secondary zero" 
          			onClick={() => this.changeResult()}>
          			{this.state.numbers[9]}
          			</div>
        		</div>
            	<Operations delete= {() => this.setState({result: 0})}/>
            </div>
        );
    }
}

class Window extends React.Component {

classFunction(){
	console.log('changed');
}

    render() {
        return (
            <input className="window form-control" disabled value={this.props.value} onChange={this.classFunction()}/>
        );
    }
}

class Button extends React.Component {



    render() {
        return (
            <div className="button btn btn-outline-secondary" onClick={this.props.onClick} >{this.props.values}</div>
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
            <div className="oper btn-lg btn btn-danger" onClick={this.props.delete}>Del</div>
            <div className="oper btn-lg btn btn-success">Enter</div>
            </div>
        );
    }
}

ReactDOM.render(
    <Calculator />,
    document.getElementById('root')
);