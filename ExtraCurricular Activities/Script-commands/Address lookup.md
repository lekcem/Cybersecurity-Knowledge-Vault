https://ebctt.com/electoral-process/registration-look-up/


(async () => {
  const firstName = "rinard";
  const lastName = "guy";

  for (let year = 2002; year <= 2003; year++) {
    for (let month = 1; month <= 12; month++) {

      const params = new URLSearchParams({
        firstname: firstName,
        lastname: lastName,
        mob: month,
        yob: year,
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

        console.log(`Checking ${month}/${year}`);

        if (
          bodyText.toLowerCase().includes("polling station") ||
          bodyText.toLowerCase().includes("electoral district") ||
          bodyText.toLowerCase().includes("registration")
        ) {
          console.log(`MATCH FOUND: ${month}/${year}`);
          console.log(bodyText);
        }

      } catch (err) {
        console.error(`Error checking ${month}/${year}`, err);
      }
    }
  }

  console.log("Search complete.");
})();