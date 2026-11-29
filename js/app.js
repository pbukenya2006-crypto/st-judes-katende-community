console.log("ST JUDE'S KATENDE COMMUNITY website loaded successfully!");

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    console.log("Navigating to:", link.textContent);
  });
});

async function updateMemberButtons() {
  const client = window.supabaseClient;

  const { data } = await client.auth.getSession();
  showMemberButtons(data.session);

  client.auth.onAuthStateChange((_event, session) => {
    showMemberButtons(session);
  });
}

function showMemberButtons(session) {
  const loggedIn = !!session;

  document.getElementById("guestButtons").style.display =
    loggedIn ? "none" : "block";

  document.getElementById("memberButtons").style.display =
    loggedIn ? "block" : "none";

  document.getElementById("guestNav").style.display =
    loggedIn ? "none" : "inline";

  document.getElementById("memberNav").style.display =
    loggedIn ? "inline" : "none";

  document.getElementById("bottomJoin").style.display =
    loggedIn ? "none" : "inline-block";

  document.getElementById("bottomProfile").style.display =
    loggedIn ? "inline-block" : "none";
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
  const { error } = await window.supabaseClient.auth.signOut();

  if (error) {
    alert("Logout failed: " + error.message);
  } else {
    window.location.reload();
  }
});

updateMemberButtons();
