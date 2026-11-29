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
updateUnreadBadge(data.session);
  client.auth.onAuthStateChange((_event, session) => {
    showMemberButtons(session);
updateUnreadBadge(session); 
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
async function updateUnreadBadge(session) {
  const badge = document.getElementById("unreadBadge");
  if (!badge) return;

  if (!session?.user) {
    badge.textContent = "0";
    badge.style.display = "none";
    return;
  }

  const { count, error } = await window.supabaseClient
    .from("social_notifications")
    .select("id", { count: "exact", head: true })
    .eq("recipient_id", session.user.id)
    .eq("is_read", false);

  if (error) {
    console.error("Unread notifications:", error.message);
    return;
  }

  badge.textContent = count || 0;
  badge.style.display = count > 0 ? "inline-block" : "none";
}
