import React from 'react';
import ReactDOM from 'react-dom';
import Login from '../login/login'
import Calculator from '../calculator/index'
import {Route, Switch, useHistory, Redirect, withRouter} from "react-router-dom";

//React version
const REACT_VERSION = React.version;

class App extends React.Component {
    changePath() {
        this.props.history.push('/calc')
    }

    render() {
        return (
            <div>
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

ReactDOM.render(
    <div className="version">React version: {REACT_VERSION}</div>,
    document.getElementById('root2')
);

export default withRouter(App);
