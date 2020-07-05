import React from 'react';
import ReactDOM from 'react-dom';
import Login from '../login/login'
import Menu from '../menu/menu'
import Calculator from '../calculator/index'
import Website from '../website/website'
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
            case 'website':
                return this.props.history.push('/website')
            default:
                 return this.props.history.push('/')
             }
         }

    render() {
        return (
            <div>
                <Switch>
                    <Route path="/menu">
                        <Menu changePath={() => this.changePath('calc')} changeToPath={() => this.changePath('website')}/>
                    </Route>
                    <Route path="/calc">
                        <Calculator />
                    </Route>
                    <Route path="/website">
                        <Website />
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
  <div>React version: {REACT_VERSION}</div>,
    document.getElementById('root2')
);

export default withRouter(App);
