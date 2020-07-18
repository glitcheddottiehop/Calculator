import React from 'react';
import ReactDOM from 'react-dom';

class Login extends React.Component {
    render() {
        return (
          <div>
            <form className="login-form" onSubmit={this.props.changePath}>
                <div className="form-group">
                    <label>Login</label>
                    <input type="email" className="form-control" />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" className="form-control" />
                </div>
                <button type="submit" className="btn btn-primary" id="submit-button">Submit</button>
            </form>
        </div>
      );
    }
  }

export default Login;
