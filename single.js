// do we have an id variable in the query string?
// if so, we will fetch the data and display it
let id_variable = getQueryString();

if (id_variable != null) {
	getTheData('./data.json', id_variable);
}

function getQueryString() {
	let urlParams = new URLSearchParams(window.location.search);
	let theID = urlParams.get('id');

	if (theID === null || theID === '') {
		return null;
	}
	// have something, return it
	return theID;
}

async function getTheData(dataPath, theID) {
	let response = await fetch(dataPath);
	let data = await response.json();
	// console.log(data);
	findChannelFromID(data.channels, theID);
}

function findChannelFromID(channelData, theID) {
	let mainElement = document.querySelector('main');
	theID = theID - 1;
	let data = channelData[theID];

	// if no data found, display a message - guard clause
	if (!data) {
		mainElement.innerHTML = `<p>Channel not found.</p>`;
		return;
	}

	// add channel information to the main element
	mainElement.innerHTML += `
        <div><h1 class="channel-title">${data.title}</h1></div>
      
        <div class="channel-img"><img src=${data.img} /></div>
        `;

	data.podcasts.forEach(function (item) {
		mainElement.innerHTML += `
            <div class="podcast">
            <div>${item.title}</div>
            <div><p>${item.info} </p></div>
             <div><a href=${item.file}>Listen </a></div>
             </div>
   
            `;
	});
}
