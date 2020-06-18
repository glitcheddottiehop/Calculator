import React from 'react';
import ReactDOM from 'react-dom';
import Login from '../login/login'
import Menu from '../menu/menu'
import Calculator from '../calculator/index'
import {Route, Switch, useHistory, Redirect, withRouter} from "react-router-dom";

//React version
const REACT_VERSION = React.version;

class App extends React.Component {

    changePath(path) {
        switch(path) {
            case 'calc':
                return this.props.history.push('/calc')
            case 'menu':
                return this.props.history.push('/menu')
            default:
                 return this.props.history.push('/')
             }
         }

    render() {
        return (
            <div>
                <Switch>
                    <Route path="/menu">
                        <Menu changePath={() => this.changePath('calc')}/>
                    </Route>
                    <Route path="/calc">
                        <Calculator />
                    </Route>
                    <Route path="/">
                        <Login changePath={() => this.changePath('menu')}/>
                    </Route>
                </Switch>
            </div>
             
        );
    }
}

ReactDOM.render(
<<<<<<< HEAD
  <div>React version: {REACT_VERSION}</div>,
=======
    <div className="version">React version: {REACT_VERSION}</div>,
>>>>>>> fe83069ff9e7ea03fd0eaa4c159514177fe603b5
    document.getElementById('root2')
);

export default withRouter(App);
