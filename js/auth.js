
const statusBox = document.getElementById("status");

function showStatus(message) {
  statusBox.textContent = message;
}

document.getElementById("showLogin").onclick = () => {
  document.getElementById("registerSection").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
  showStatus("");
};

document.getElementById("showRegister").onclick = () => {
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("registerSection").classList.remove("hidden");
  showStatus("");
};

// Registration
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const button = e.submitter;
  button.disabled = true;
  showStatus("Creating your account...");

  try {
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const memberType = document.getElementById("memberType").value;

    const { data, error } = await window.supabaseClient.auth.signUp({
      email,
      password,
options: {
  emailRedirectTo: "https://pbukenya2006-crypto.github.io/st-judes-katende-community/register.html",
  data: {
    full_name: fullName,
    member_type: memberType
  }
}
    });

    if (error) throw error;

    if (data.session) {
      showStatus("Registration successful! You can now log in.");
    } else {
      showStatus("Registration received! Check your email to confirm your account.");
    }

    document.getElementById("registerForm").reset();

  } catch (error) {
    showStatus("Registration failed: " + error.message);
  } finally {
    button.disabled = false;
  }
});

// Login
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const button = e.submitter;
  button.disabled = true;
  showStatus("Signing you in...");

  try {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const { data, error } = await window.supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    showStatus("Welcome! You are successfully logged in.");

    window.location.href = "index.html";

  } catch (error) {
    showStatus("Login failed: " + error.message);
  } finally {
    button.disabled = false;
  }
});
