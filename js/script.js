// grab the <ul> from the html and save it in a global variable
const cdsUl = document.querySelector('#cdsUl');
loadCds();

// SHOW CD
function showCd(cd){
    // create a <li> element to hold a row of information
    const cdLi = document.createElement('li');

    // create <span> elements and give them the textcontent of the value of the matching inputfield
    const authorSpan = document.createElement('span');
    authorSpan.className = 'author';
    authorSpan.textContent = cd.author;

    const titleSpan = document.createElement('span');
    titleSpan.className = 'title';
    titleSpan.textContent = cd.title;

    const yearSpan = document.createElement('span');
    yearSpan.className = 'year';
    yearSpan.textContent = cd.year;

    // create button for deleting rows
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'deleteBtn';
    deleteBtn.textContent = 'X';

    cdLi.append(authorSpan, titleSpan, yearSpan, deleteBtn);
    cdsUl.append(cdLi);

}

document.querySelector('#cdForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const author = e.target.author.value;
    const title = e.target.title.value;
    const year = e.target.year.value;
    const cd = {
        'author': author, 
        'title':title, 
        'year':year
    };
    showCd(cd);
    saveCd(cd);
});

// DELETE FROM LIST AND LOCALSTORAGE
// listen for cick on the whole <ul>
cdsUl.addEventListener('click', (e) => {
    // if the clicked element contains the class deleteBtn then remove the closest parent <li>
    if (e.target.classList.contains('deleteBtn')) {
        const li = e.target.closest('li');
        const cdAuthor = li.querySelector('.author').textContent;
        const cdTitle = li.querySelector('.title').textContent;
        const cdYear = li.querySelector('.year').textContent;
        
        e.target.closest('li').remove();
        let savedCds = JSON.parse(localStorage.getItem('savedCds')) || [];
        // filter the saved cds and keep only the cd's that do not match
        savedCds = savedCds.filter(cd => !(cd.author === cdAuthor && cd.title === cdTitle && cd.year === cdYear));
        localStorage.setItem('savedCds', JSON.stringify(savedCds));
    }
});

// SAVE CD IN LOCALSTORAGE
function saveCd(cd){
    const savedCds = JSON.parse(localStorage.getItem('savedCds')) || [];
    savedCds.push(cd);
    localStorage.setItem('savedCds', JSON.stringify(savedCds));
}

// LOAD CDS FROM LOCALSTORAGE
function loadCds(){
    const savedCds = JSON.parse(localStorage.getItem('savedCds')) || [];
    savedCds.forEach(cd => {
        showCd(cd);
    });
}

