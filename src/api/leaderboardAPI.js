export default async function fetchLeaderboard() {
  try {
    const response = await fetch("http://localhost:3000/api/leaderboard");

    const data = response.ok ? await response.json() : false;

    return data;
  } catch (error) {
    return false;
  }
}
