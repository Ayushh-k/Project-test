async function searchUser() {
  const username = document.getElementById("username").value;
  const result = document.getElementById("result");

  result.innerHTML = "Loading...";

  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);

    if (userRes.status === 404) {
      result.innerHTML = "❌ User not found";
      return;
    }

    const userData = await userRes.json();

    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
    );
    const repos = await repoRes.json();

    result.innerHTML = `
      <img src="${userData.avatar_url}">
      <h3>${userData.login}</h3>
      <p>${userData.bio || "No bio available"}</p>
      <p>Followers: ${userData.followers}</p>

      <h4>Latest Repositories</h4>
      <ul>
        ${repos.map(repo => `<li>${repo.name}</li>`).join("")}
      </ul>
    `;
  } catch (error) {
    result.innerHTML = "Something went wrong ⚠️";
  }
}
