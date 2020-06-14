import React from 'react';
import ReactDOM from 'react-dom';

//REact version
const REACT_VERSION = React.version;

class Login extends React.Component {
    render() {
        return (
            <div>
                <form onSubmit={this.props.changePath}>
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
            </div>
        );
    }
}

ReactDOM.render(
   <div>React version: {REACT_VERSION}</div>,
    document.getElementById('root2')
);

export default Login;


