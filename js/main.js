let bookmarks = []; // array to store bookmarks
const tableContent = document.getElementById("tableContent");

function addBookmark() {
    const name = document.getElementById("bookmarkName").value.trim();
    const url = document.getElementById("bookmarkURL").value.trim();

    // if (name.length < 3 || !isValidURL(url)) {
    //     alert("Please enter a valid site name and URL.");
    //     return;
    // } 


    // push new bookmark
    bookmarks.push({ name, url });

    // re-render table
    renderTable();

    // clear inputs
    document.getElementById("bookmarkName").value = "";
    document.getElementById("bookmarkURL").value = "";
}

// validate url
function isValidURL(str) {
    const pattern = new RegExp(
        "^(https?:\\/\\/)?" + // protocol
        "((([a-zA-Z0-9\\-]+\\.)+[a-zA-Z]{2,})|" + // domain name
        "localhost|" + // localhost
        "\\d{1,3}(\\.\\d{1,3}){3})" + // OR ip
        "(\\:\\d+)?(\\/.*)?$",
        "i"
    );
    return pattern.test(str);
}

// render table rows
function renderTable() {
    let rows = "";
    bookmarks.forEach((bookmark, index) => {
        rows += `
    <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td>
        <a href="${bookmark.url}" target="_blank" class="btn visit-btn">
            <i class="fa-solid fa-eye"></i> Visit
        </a>
        </td>
        <td>
        <button class="btn btn-danger" onclick="deleteBookmark(${index})">
            <i class="fa-solid fa-trash"></i> Delete
        </button>
        </td>
    </tr>
    `;
    });
    tableContent.innerHTML = rows;
}

// delete bookmark
function deleteBookmark(i) {
    bookmarks.splice(i, 1);
    renderTable();
}

function openModal() {
  document.getElementById("errorModal").style.display = "block";
}

function closeModal() {
  document.getElementById("errorModal").style.display = "none";
}

