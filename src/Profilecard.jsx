function ProfileCard() {
  return (
    <div>
      <h2>necromancer-xd</h2>
      <p>React Developer in training</p>
      <button>Follow</button>
    </div>
  );
}

export default ProfileCard;

function ProfileCard({ name, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
      <button>Follow</button>
    </div>
  );
}

export default ProfileCard;

import { useState } from 'react'

function ProfileCard({ name, role }) {
  const [following, setFollowing] = useState(false)

  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
      <button onClick={() => setFollowing(!following)}>
        {following ? 'Unfollow' : 'Follow'}
      </button>
    </div>
  );
}

export default ProfileCard;