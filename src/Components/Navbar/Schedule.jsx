import { matches } from "../data/matches";
import "./Schedule.css";

const Schedule = () => {
  return (
    <div className="schedule-container">
      <h2>League Schedule</h2>

      <table>
        <thead>
          <tr>
            <th>Date/Time</th>
            <th>Home Team</th>
            <th>Score</th>
            <th>Away Team</th>
          </tr>
        </thead>

        <tbody>
          {matches.map((match, index) => (
            <tr key={index}>
              <td>{match.date}</td>
              <td>
                {match.homeFlag} {match.home}
              </td>
              <td className="score">{match.score}</td>
              <td>
                {match.awayFlag} {match.away}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="api">API Version: 1.0</p>
    </div>
  );
};

export default Schedule;
