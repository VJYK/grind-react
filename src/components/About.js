import React from "react";
import User from "./User";
import UserClass from "./UserClass";


class About extends React.Component {
    constructor(props){
        super(props)
    }
    state={
        userInfo:{}
    }
    async componentDidMount(){
        const data = await fetch("https://api.github.com/users/vijaykumarmishra");
        const json = await data.json();
        this.setState({
            userInfo:json
        })
    }
    render(){
       return (<div>
            <h1>About Us Page</h1>
            <p>This is the about us page of our application.</p>
            <User/>
            <UserClass userInfo={this.state.userInfo}/>
        </div>)
    }
}

export default About;