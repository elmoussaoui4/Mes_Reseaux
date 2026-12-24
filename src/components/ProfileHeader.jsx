import myImage from '../assets/Aura.jpg'
function ProfileHeader({ username, description }) {

  return (
    <header className="profile-header">
      <div className="avatar-wrapper">
        <img
            src={myImage}
            alt="EM"
            className="avatar-image"
          />
      </div>

      <h1 className="profile-username">{username}</h1>
      <p className="profile-description">{description}</p>
    </header>
  );
}

export default ProfileHeader;

