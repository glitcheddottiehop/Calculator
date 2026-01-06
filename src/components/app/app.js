import React from 'react';
import ReactDOM from 'react-dom';
import Login from '../login/login'
import Calculator from '../calculator/index'
import {Route, Switch, useHistory, Redirect, withRouter} from "react-router-dom";

//REact version
const REACT_VERSION = React.version;

class App extends React.Component {
    changePath() {
        this.props.history.push('/calc')
    }

    render() {
        return (
            <div className="app-wrapper">
                <Switch>
                    <Route path="/calc">
                        <Calculator />
                    </Route>
                    <Route path="/">
                        <Login changePath={() =>this.changePath()}/>
                    </Route>
                </Switch>
            </div>
        );
    }
}

export default withRouter(App);
