document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#fileTable tbody");
  const searchInput = document.getElementById("searchInput");
  const clearAllButton = document.getElementById("clearAll");

  function loadUploads(filter = "") {
    chrome.storage.local.get({ uploads: [] }, (result) => {
      tableBody.innerHTML = "";

      result.uploads
        .filter((upload) => upload.originalUrl.includes(filter))
        .forEach((upload, index) => {
          const row = document.createElement("tr");

          row.innerHTML = `
              <td><a href="${upload.originalUrl}" target="_blank">${upload.originalUrl}</a></td>
              <td><a href="${upload.githubUrl}" target="_blank">Download</a></td>
              <td><button data-index="${index}" class="delete-btn">Remove</button></td>
            `;

          tableBody.appendChild(row);
        });

      document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const index = e.target.dataset.index;
          chrome.storage.local.get({ uploads: [] }, (result) => {
            result.uploads.splice(index, 1);
            chrome.storage.local.set({ uploads: result.uploads }, () =>
              loadUploads(searchInput.value)
            );
          });
        });
      });
    });
  }

  searchInput.addEventListener("input", () => {
    loadUploads(searchInput.value);
  });

  clearAllButton.addEventListener("click", () => {
    if (
      confirm(
        "Are you sure you want to clear all data? This action cannot be undone."
      )
    ) {
      chrome.storage.local.set({ uploads: [] }, () => loadUploads());
    }
  });

  loadUploads();
});
