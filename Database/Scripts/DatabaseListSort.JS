let DIC_IDS = {};
fetch("/DIC/Database/Data/Data_Indiv.JSON")
  .then((response) => response.json())
  .then((data) => {DIC_IDS = data; 
    checkDataLoaded();})
  .catch((error) => console.error("Error loading Indiv JSON", error)); //print() --> console use F12 to see work

let Group_IDS = {};
fetch("/DIC/Database/Data/Data_Group.JSON")
  .then((response) => response.json())
  .then((data) => {Group_IDS = data;
    checkDataLoaded();})
  .catch((error) => console.error("Error loading Group JSON", error))

let Bounty_IDS = {};
fetch("/DIC/Database/Data/Data_Bounty.JSON")
  .then((response) => response.json())
  .then((data) => {Bounty_IDS = data; 
    checkDataLoaded();})
  .catch((error) => console.error("Error loading Bounty JSON", error))

let indiv = [];
let group = [];
let bounty = [];
let IDS = [indiv, group, bounty];
function listmaker() //indiv, group, bounty
    {for (let type = 0; type < mode.length; type += 1) //indexes lists in IDS as indiv = 0, group = 1, bounty = 2
        {IDS[type] = Object.keys(mode[type]);} //appends each type of IDS to respective list
    return IDS;}

let count = 0;
function checkDataLoaded() 
    {console.log("DATA LOADED");
    count += 1;
    if (count === 3) {mode = [DIC_IDS, Group_IDS, Bounty_IDS]; listmaker(); displayresults(); sort();
    document.getElementById("sortfn").addEventListener("submit", function(event) {event.preventDefault(); sort();})}}

function displayresults()
    {console.log("RESULTS ARE DISPLAYING");
    
    let lists = [document.getElementById("list1"), document.getElementById("list2"), document.getElementById("list3")];
    let names = ["I", "G", "B"];
    for (let type = 0; type < IDS.length; type += 1) //indexes the type of ID and goes through each list to make the ul in html
        {lists[type].innerHTML = "";
        let ul = document.createElement("ul");
        ul.id = names[type];
        for (let ID of IDS[type]) 
            {let result = document.createElement("li");
            result.dataset.id = ID;
            let link = document.createElement("a");
            link.id = "intlink"
            link.href = ID + "_" + mode[type][ID]["Name"].replace(/\s+/g, "_") + ".html";
            link.textContent = ID + ": " + mode[type][ID]["Name"];
            result.appendChild(link);
            ul.appendChild(result);}
        lists[type].appendChild(ul);}}

function sort() {
    console.log("SORT BUTTON WORKED");

    const lists = ["I", "G", "B"];
    const arrange = document.getElementById("sort").value;
    lists.forEach((id, type) => 
        {const list = document.getElementById(id);
        const items = Array.from(list.children);
        if (arrange === "Chronological") 
            {items.sort((a, b) => mode[type][a.dataset.id]["Date Code"] - mode[type][b.dataset.id]["Date Code"]);}
        else if (arrange === "Antichronological") 
            {items.sort((a, b) => mode[type][b.dataset.id]["Date Code"] - mode[type][a.dataset.id]["Date Code"]);}
        else if (arrange === "A-Z") 
            {items.sort((a, b) =>mode[type][a.dataset.id]["Name"].localeCompare(mode[type][b.dataset.id]["Name"]));}
        else if (arrange === "Z-A") 
            {items.sort((a, b) =>mode[type][b.dataset.id]["Name"].localeCompare(mode[type][a.dataset.id]["Name"]));}
        items.forEach(item => list.appendChild(item));});}
