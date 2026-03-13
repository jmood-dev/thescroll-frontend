import { Link } from 'react-router'

function User({ user }) {

  return (
    <span>
      <Link to={"/profile/" + user._id} className='userLink'>
        <img
          alt=""
          src={user.profileImg}
          width="30"
          height="30"
          className="d-inline-block align-top"
          style={{ borderRadius: '50%' }}
        />
        <span> {user.displayName} </span>
        <span style={{color: "grey", fontSize: "1rem"}}>@{user.username}</span>
      </Link>
    </span>
  );
}

export default User;
