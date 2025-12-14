console.log("😊 Content script loaded!");

document.addEventListener("change", async (event) => {
  if (event.target.tagName === "INPUT" && event.target.type === "file") {
    console.log("😊 File input changed!");
    const file = event.target.files[0];

    if (file && file.type === "application/pdf") {
      const reader = new FileReader();
      reader.onload = () => {
        chrome.runtime.sendMessage({
          action: "uploadPDF",
          fileName: file.name,
          fileData: reader.result.split(",")[1], // Base64
          pageUrl: window.location.href,
        });
        console.log("😊 PDF uploaded successfully!");
      };
      reader.readAsDataURL(file);
    }
  }
});
