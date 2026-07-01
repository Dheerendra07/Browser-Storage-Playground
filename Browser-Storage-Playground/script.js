document.addEventListener("DOMContentLoaded", function () {
  // Selecting DOM elements
  const localNameInput = document.getElementById("localNameInput");
  const localSaveButton = document.getElementById("localSaveButton");
  const localGetButton = document.getElementById("localGetButton");
  const localDeleteButton = document.getElementById("localDeleteButton");
  const localClearButton = document.getElementById("localClearButton");
  const localOutput = document.getElementById("localOutput");

  const sessionNameInput = document.getElementById("sessionNameInput");
  const sessionSaveButton = document.getElementById("sessionSaveButton");
  const sessionGetButton = document.getElementById("sessionGetButton");
  const sessionDeleteButton = document.getElementById("sessionDeleteButton");
  const sessionOutput = document.getElementById("sessionOutput");

  const cookieValueInput = document.getElementById("cookieValueInput");
  const cookieSaveButton = document.getElementById("cookieSaveButton");
  const cookieReadButton = document.getElementById("cookieReadButton");
  const cookieDeleteButton = document.getElementById("cookieDeleteButton");
  const cookieOutput = document.getElementById("cookieOutput");

  const messageBox = document.getElementById("messageBox");
  const localViewer = document.getElementById("localViewer");
  const sessionViewer = document.getElementById("sessionViewer");
  const cookieViewer = document.getElementById("cookieViewer");

  // Showing simple messages to the user
  let messageTimer;
  function showMessage(text) {
    messageBox.textContent = text;
    messageBox.classList.add("show");

    clearTimeout(messageTimer);
    messageTimer = setTimeout(function () {
      messageBox.classList.remove("show");
    }, 2200);
  }

  // Building readable storage data for the viewer
  function formatStorageData(storage) {
    const items = {};
    for (let i = 0; i < storage.length; i += 1) {
      const key = storage.key(i);
      items[key] = storage.getItem(key);
    }

    if (Object.keys(items).length === 0) {
      return "No data saved yet.";
    }

    return JSON.stringify(items, null, 2);
  }

  // Updating the live viewer section
  function updateViewer() {
    localViewer.textContent = formatStorageData(localStorage);
    sessionViewer.textContent = formatStorageData(sessionStorage);
    cookieViewer.textContent = getCookieText();
  }

  // Reading cookies from the document
  function getCookieText() {
    if (document.cookie === "") {
      return "No cookies saved.";
    }

    return document.cookie
      .split(";")
      .map(function (item) {
        return item.trim();
      })
      .filter(function (item) {
        return item.length > 0;
      })
      .join("\n");
  }

  // Saving a cookie with a 1-day expiry
  function setCookie(name, value) {
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=86400; path=/`;
  }

  // Reading a cookie by name
  function getCookie(name) {
    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i += 1) {
      const cookie = cookies[i].trim();
      if (cookie.startsWith(name + "=")) {
        return decodeURIComponent(cookie.substring(name.length + 1));
      }
    }

    return "";
  }

  // Deleting a cookie
  function deleteCookie(name) {
    document.cookie = `${name}=; max-age=0; path=/`;
  }

  // Local Storage actions
  localSaveButton.addEventListener("click", function () {
    const value = localNameInput.value.trim();

    if (value === "") {
      showMessage("Please enter a name first.");
      return;
    }

    localStorage.setItem("studentName", value);
    localOutput.textContent = `Saved value: ${value}`;
    showMessage("Local Storage Saved");
    updateViewer();
  });

  localGetButton.addEventListener("click", function () {
    const value = localStorage.getItem("studentName");

    if (value) {
      localOutput.textContent = `Data Retrieved: ${value}`;
      showMessage("Data Retrieved");
    } else {
      localOutput.textContent = "No local storage data found.";
      showMessage("No data found");
    }
  });

  localDeleteButton.addEventListener("click", function () {
    localStorage.removeItem("studentName");
    localOutput.textContent = "Data Deleted";
    showMessage("Local Storage Deleted");
    updateViewer();
  });

  localClearButton.addEventListener("click", function () {
    localStorage.clear();
    localOutput.textContent = "All local storage data cleared.";
    showMessage("All Local Storage Cleared");
    updateViewer();
  });

  // Session Storage actions
  sessionSaveButton.addEventListener("click", function () {
    const value = sessionNameInput.value.trim();

    if (value === "") {
      showMessage("Please enter a college name first.");
      return;
    }

    sessionStorage.setItem("collegeName", value);
    sessionOutput.textContent = `Saved value: ${value}`;
    showMessage("Session Storage Saved");
    updateViewer();
  });

  sessionGetButton.addEventListener("click", function () {
    const value = sessionStorage.getItem("collegeName");

    if (value) {
      sessionOutput.textContent = `Data Retrieved: ${value}`;
      showMessage("Session Data Retrieved");
    } else {
      sessionOutput.textContent = "No session storage data found.";
      showMessage("No session data found");
    }
  });

  sessionDeleteButton.addEventListener("click", function () {
    sessionStorage.removeItem("collegeName");
    sessionOutput.textContent = "Data Deleted";
    showMessage("Session Storage Deleted");
    updateViewer();
  });

  // Cookie actions
  cookieSaveButton.addEventListener("click", function () {
    const value = cookieValueInput.value.trim();

    if (value === "") {
      showMessage("Please enter a color first.");
      return;
    }

    setCookie("favoriteColor", value);
    cookieOutput.textContent = `Cookie saved: ${value}`;
    showMessage("Cookie Created");
    updateViewer();
  });

  cookieReadButton.addEventListener("click", function () {
    const value = getCookie("favoriteColor");

    if (value) {
      cookieOutput.textContent = `Cookie value: ${value}`;
      showMessage("Cookie Read");
    } else {
      cookieOutput.textContent = "No cookie found.";
      showMessage("No cookie found");
    }
  });

  cookieDeleteButton.addEventListener("click", function () {
    deleteCookie("favoriteColor");
    cookieOutput.textContent = "Cookie deleted.";
    showMessage("Cookie Deleted");
    updateViewer();
  });

  // Load any saved data when the page opens
  const savedLocalValue = localStorage.getItem("studentName");
  if (savedLocalValue) {
    localOutput.textContent = `Saved value: ${savedLocalValue}`;
  }

  const savedSessionValue = sessionStorage.getItem("collegeName");
  if (savedSessionValue) {
    sessionOutput.textContent = `Saved value: ${savedSessionValue}`;
  }

  const savedCookieValue = getCookie("favoriteColor");
  if (savedCookieValue) {
    cookieOutput.textContent = `Cookie value: ${savedCookieValue}`;
  }

  updateViewer();
});
