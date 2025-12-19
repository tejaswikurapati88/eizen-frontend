import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaderboard } from "../store/leaderboardSlice";

const Leaderboard = () => {
  const dispatch = useDispatch();
  const { users, loading, error, lastUpdated } = useSelector(
    (state) => state.leaderboard
  );

  useEffect(() => {
    dispatch(fetchLeaderboard());

    const interval = setInterval(() => {
      dispatch(fetchLeaderboard());
    }, 5* 1000); 

    return () => clearInterval(interval);
  }, [dispatch]);

  if (loading) return <p>Loading leaderboard...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Leaderboard</h2>
      <small>Last updated: {lastUpdated}</small>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            #{user.rank} {user.name} — {user.score}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
