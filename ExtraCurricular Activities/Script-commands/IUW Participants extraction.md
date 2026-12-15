[EXTRACTED DATA]

Participant 1
Name: Josiah Alexis
Image:
https://myelearning.sta.uwi.edu/pluginfile.php/2100196/user/icon/boost/f2?rev=45865327

Participant 2
Name: Will Wattley
Image:
https://myelearning.sta.uwi.edu/pluginfile.php/2084095/user/icon/boost/f2?rev=45761510

Invalid / Empty Record
Name: [empty]
User ID: null
Profile:
https://myelearning.sta.uwi.edu/user/view.php?id=null

[USER ID EXTRACTION SCRIPT]

async function autoClickPaginationAndFetchParticipants() {
let allParticipants = [];
let pageNumber = 1;

```
while (pageNumber <= 11) {
    console.log(`Fetching page ${pageNumber}...`);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const links = document.querySelectorAll('a.aabtn');

    links.forEach((link, index) => {
        const name = link.textContent.trim();
        const href = link.getAttribute('href');

        const urlParams = new URLSearchParams(
            href.split('?')[1]
        );
        const userId = urlParams.get('id');

        allParticipants.push({
            name,
            userId,
            url: `https://myelearning.sta.uwi.edu/user/view.php?id=${userId}`
        });

        console.log(`Participant ${index + 1}:`);
        console.log(`Name: ${name}`);
        console.log(`User ID: ${userId}`);
    });

    const nextPageButton =
        document.querySelector(
            '.page-item.active + .page-item a.page-link'
        );

    if (nextPageButton) {
        console.log(`Clicking page ${pageNumber + 1}...`);
        nextPageButton.click();
        pageNumber++;
    } else {
        console.log('No more pages.');
        break;
    }
}

console.log('All participants fetched:', allParticipants);
```

}

autoClickPaginationAndFetchParticipants();

[IMAGE URL EXTRACTION SCRIPT]

async function autoClickPaginationAndFetchParticipants() {
let allParticipants = [];
let pageNumber = 1;

```
while (pageNumber <= 11) {
    console.log(`Fetching page ${pageNumber}...`);

    await new Promise(resolve => {
        const interval = setInterval(() => {
            const links =
                document.querySelectorAll('a.aabtn');

            if (links.length > 0) {
                clearInterval(interval);
                resolve();
            }
        }, 500);
    });

    const links = document.querySelectorAll('a.aabtn');

    links.forEach((link, index) => {
        const name = link.textContent.trim();
        const img = link.querySelector('img.userpicture');
        const imageUrl = img
            ? img.getAttribute('src')
            : null;

        if (!imageUrl) return;

        allParticipants.push({
            name,
            imageUrl
        });

        console.log(`Participant ${index + 1}:`);
        console.log(`Name: ${name}`);
        console.log(`Image URL: ${imageUrl}`);
    });

    const nextPageButton =
        document.querySelector(
            '.page-item.active + .page-item a.page-link'
        );

    if (nextPageButton) {
        console.log(`Clicking page ${pageNumber + 1}...`);
        nextPageButton.click();
        pageNumber++;
    } else {
        console.log('No more pages.');
        break;
    }
}

console.log('All participants fetched:', allParticipants);
```

}

autoClickPaginationAndFetchParticipants();
