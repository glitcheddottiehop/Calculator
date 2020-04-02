import React from 'react';


//Window to show calculated result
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

export default Window;
