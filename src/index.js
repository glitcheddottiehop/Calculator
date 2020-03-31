// import PropTypes from 'prop-types';
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import Login from './components/login/login'
import Calculator from './components/calculator/index'
import { BrowserRouter as Router, Route, Switch, useHistory, Redirect} from "react-router-dom";
// import { createBrowserHistory } from "history";


class App extends React.Component {

    changePath() {
        // let history = useHistory();
        // history.push("/calc");
        this.props.history.push("/calc");
        // return <Redirect to='/calc' />;
    }

    render() {
        return (
            <Router>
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
            </Router>
        );
    }
}


ReactDOM.render(
    <Router>
        <App />
     </Router>,
    document.getElementById('root')
);