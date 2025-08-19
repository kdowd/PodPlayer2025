async function getTheData() {
    let response = await fetch('./data.json');
    let data = await response.json();

    // check if we have data
    console.log(data);
    loopTheBooks(data.channels);


}


function loopTheBooks(booksList) {
    let wrapper = document.querySelector(".books-list");


    booksList.forEach(function (item) {
        wrapper.innerHTML += ` 
        <div class="card">
            <a href="./single.html?id=${item.id}" >
                <img class="card-img" src=${item.img} alt="" />
            </a>
        </div>
        `;

    });
}

getTheData();