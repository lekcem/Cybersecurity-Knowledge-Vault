(async () => {
  const params = new URLSearchParams({
    firstname: "meckel",
    lastname: "khan",
    mob: 9, // September
    yob: 2004,
    list: "All", // All Constituencies
    "check-registration": "Check Registration & Polling Station"
  });

  try {
    const response = await fetch(
      `/electoral-process/registration-look-up/?${params.toString()}`
    );

    const html = await response.text();

    const doc = new DOMParser().parseFromString(html, "text/html");
    const bodyText = doc.body.innerText;

    console.log("Search Result:");
    console.log(bodyText);

  } catch (err) {
    console.error("Error:", err);
  }
})();