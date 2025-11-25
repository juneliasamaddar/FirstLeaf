async function fetchIssues() {
  const repo = "Rohit-554/FirstLeaf";
  const apiUrl = `https://api.github.com/repos/${repo}/issues?labels=good%20first%20issue&state=open`;

  try {
    const response = await fetch(apiUrl);
    const issues = await response.json();

    const issuesContainer = document.getElementById("issues");

    issuesContainer.innerHTML = issues.map(issue => `
      <div class="issue-card">
        <h3>${issue.title}</h3>
        <p>${issue.body.substring(0, 150)}...</p>
        <a href="${issue.html_url}" target="_blank">View Issue</a>
      </div>
    `).join("");
  } catch (error) {
    console.error("Error fetching issues:", error);
  }
}

fetchIssues();
