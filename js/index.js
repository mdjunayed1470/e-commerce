 document.getElementById('logout').addEventListener('click', function(event) {
    event.preventDefault(); // Prevents page refresh
    const confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      // ekhane logout er kaj korbe, for example redirect
      window.location.href = "index.html"; // or "index.html" or any logout logic
    }
  });


function message() {
  alert("Sorry ! Product Not Available. Please try again later.");
}