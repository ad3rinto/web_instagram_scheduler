function showTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
}

function loadNextImage() {
  // Placeholder: Fetch next image from backend
  alert("Load next image logic goes here.");
}

function generateCaption() {
  // Placeholder: Call OpenAI API via backend
  document.getElementById("caption-editor").value = "Generated caption will appear here...";
  document.getElementById("status").innerText = "Caption generated!";
}

function approvePost() {
  alert("Post approved and scheduled.");
}

function rejectImage() {
  alert("Image rejected.");
}

function saveDraft() {
  alert("Draft saved.");
}

function saveSettings(event) {
  event.preventDefault();
  alert("Settings saved.");
}

function refreshHistory() {
  alert("History refreshed.");
}
