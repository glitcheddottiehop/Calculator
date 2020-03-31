import React from 'react';
import ReactDOM from 'react-dom';
// import PropTypes from 'prop-types';
import './index.css';
import {BrowserRouter, Route, Switch} from "react-router-dom";
import Calculator from '../src/index'

class Login extends React.Component {
    render() {
        return (

            <div>
                <form>
                    <div className="form-group">
                        <label htmlFor="exampleInputEmail1">Login</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                    </div>
                    <div className="form-group">
                        <label htmlFor="exampleInputPassword1">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1"/>
                    </div>
                    <button type="submit" className="btn btn-primary" id="submit-button">Submit</button>
                </form>
                <div>
                    <Route exact path="/calc" component={Calculator}/>
                </div>
            </div>

        );
    }
}

ReactDOM.render(
    <BrowserRouter><Login /></BrowserRouter>,
    document.getElementById('root')
);

// export default Login;


