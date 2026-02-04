import React from "react";
class UserClass extends React.Component {
    constructor(props){
        super(props);
    }
  render() {
    console.log(this.props);
    const {avatar_url} = this.props;
    return (
      <div className="user-card">
        <img src={avatar_url}/>
        <p> Name:{this.props.name}</p>
        <p>Email:vijay@abc.com</p>
     </div>  
    )
  }
}

export default UserClass;
