//import all of the JSON first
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

fetch("/DIC/Database/Database_Mode_Button.html")
    .then(response => response.text())
    .then(data => {document.getElementById("dic-id-mode").innerHTML = data;
        checkDataLoaded();})
    .catch((error) => console.error("Error loading mode button html", error));

let count = 0;
function checkDataLoaded() 
    {console.log("DATA LOADED");
    count += 1;
    if (count === 4) {modeswitch();
    document.getElementById("modefn").addEventListener("submit", function(event) {event.preventDefault(); modeswitch();});}} //this way it opens the indiv search automatically once the page opens

//Functions for each search field .append --> .push, len() --> .length, use let, lower() --> toLowerCase(), translated straight from my python draft
let IDSres = [];
function IDfind(ID) //indiv, group, bounty
    {for (let IDnumber in mode)
        {let number = String(IDnumber).toLowerCase();
        if (ID == null){break;}    
        else
            {if (number.includes(ID.toLowerCase()))
                {IDSres.push(IDnumber);}}}
    return IDSres;}

let namesres = [];
function namesort(name) //indiv, group, bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        let item = String(info["Name"]).toLowerCase(); //turns the name data to strings
        if (name == null){break;}   
        else
            {if (item.includes(name.toLowerCase())) //if the input/string is part of the attribute data then works
                {namesres.push(IDnumber);}}}
    return namesres;}

let dateres= [];
function datesort(date1,date2) //indiv, group, bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        if (date1 == null && date2 == null){break;} //&& means both must be true
        else if (date1 == null){break;} 
        else if (date2 == null) //allows for exact date
            {if (date1 == info["Date Code"])
                {dateres.push(IDnumber);}}
        else //makes the parameter a range
            {if (date1 <= info["Date Code"] && info["Date Code"] <= date2) //the date is written as a number yyyymmdd that will be between two dates
                {dateres.push(IDnumber);}}}
    return dateres;}

let speciesres= [];
function speciessort(specieslist) //indiv, bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        let species = info["Species"]; //this gives the set {[selachiman, carcharian], [serpenteshri, daschiman], [human, vulpeserin], [human], ...etc}
        if (specieslist.length == 0){break;}
        else
            {if (specieslist.every(item => species.includes(item))) // returns true if ALL species inputted belong to the internal species list
                {speciesres.push(IDnumber);}}}
    return speciesres;}

let affinityres= []; 
function affinitysort(affinity) //indiv, bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        if (affinity == null){break;}
        else
            {if (info["Affinity"] == affinity)
                {affinityres.push(IDnumber);}}}
    return affinityres;}

let hostres = [];
function hostsort(host) //indiv, bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        if (host == null){break;}
        else
            {if (info["Host"] == host)
                {hostres.push(IDnumber);}}}
    return hostres;}

let colorsres = [];
function energycolorsort(color) //indiv, bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        if (color == null){break;}    
        else
            {if (info["Energy Color"] == color)
                {colorsres.push(IDnumber);}}}
    return colorsres;}

let soulares = []; //indiv, bounty
function soularmsort(weapon)
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        let item = String(info["Soul Arm"]).toLowerCase();
        if (weapon == null){break;}
        else
            {if (item.includes(weapon.toLowerCase()))
                {soulares.push(IDnumber);}}}
    return soulares;}

let membersres= []; //this function is unique as it needs to check if my input spelling is correct, but based on speciessort
function memberssort(memberslist) //group
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        let member = info["Member Names"].map(member => String(member).toLowerCase()); //this gives the set {[John Doe, Jane Doe], [Jayne Doe, Jake Doe],...etc}
        if (memberslist.length == 0){break;}
        else 
            {if (memberslist.every(item => member.some(member => member.includes(item.toLowerCase())))) // returns true if ALL members inputted belong to list
                {membersres.push(IDnumber);}}}
    return membersres;}

let memIDsres= [];
function memIDssort(memIDslist) //group
    {for (let IDnumber in mode) 
        {let info = mode[IDnumber];
        let memID = info["Member IDs"].map(ID => String(ID).toLowerCase());
        if (memIDslist.length == 0){break;}
        else
            {if (memIDslist.every(item => memID.some(ID => ID.includes(item.toLowerCase())))) 
                {memIDsres.push(IDnumber);}}}
    return memIDsres;}

let sizeres= [];
function sizesort(size) //group
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        if (size == null){break;}
        else
            {if (info["Size of Group"] == size)
                {sizeres.push(IDnumber);}}}
    return sizeres;}

let statusres = [];
function statussort(status) //bounty
    {for (let IDnumber in mode)
        {let info = mode[IDnumber];
        if (status == null){break;}
        else
            {if (info["Status"] == status)
                {statusres.push(IDnumber);}}}
    return statusres;}

//functions related to the displaying of the data/results returned
function displayresults()
    {console.log("RESULTS ARE DISPLAYING");

    let resultsDiv = document.getElementById("results");
    let noneDiv = document.getElementById("none");
    resultsDiv.innerHTML = "";
    noneDiv.hidden = true; //No results hidden by default
    if (assorted.length > 0)
        {let ul = document.createElement("ul");
        ul.id = "resultsList"; //this is so the sort can actually sort
            for (let ID of assorted)
                {let result = document.createElement("li"); //creates list attrib for each result
                result.dataset.id = ID;
                let link = document.createElement("a"); //creates link attrib for each result
                link.id = "intlink";
                let filename = "/DIC/Database/" + ID + "_" + mode[ID]["Name"].replace(/\s+/g, "_") + ".html"; //matches my convention \s+ --> find multiple space g --> check global
                link.href = filename; //link attatches
                link.textContent = ID + ": " + mode[ID]["Name"]; //gives you ID/name you can interpret
                result.appendChild(link);
                ul.appendChild(result);}
                resultsDiv.appendChild(ul);
            fetch("/DIC/Database/Database_Result_Sort.html")
                .then(response => response.text())
                .then(data => {document.getElementById("dic-result-sort").innerHTML = data;
                    document.getElementById("sortfn").addEventListener("submit", function(event) {event.preventDefault(); sort();});
                    sort();})
                .catch((error) => console.error("Error loading sort button html", error));}
    else
        {noneDiv.hidden = false;}} //if the list empty, then reveals the no results

function sort() 
    {console.log("SORT BUTTON WORKED");
    
    const list = document.getElementById("resultsList"); //pulls from the results in the HTML
    if (!list) return;
    const items = Array.from(list.children); //returns the <li> attribute and puts it in an array to map
    const arrange = document.getElementById("sort").value; //takes from the sort button in HTML
    if (arrange === "Chronological") //we love mapping in this house, I used date code because bounty and group ID formats aren't in chronological order
        {items.sort((a, b) => mode[a.dataset.id]["Date Code"] - mode[b.dataset.id]["Date Code"]);} 
    else if (arrange === "Antichronological") 
        {items.sort((a, b) => mode[b.dataset.id]["Date Code"] - mode[a.dataset.id]["Date Code"]);} 
    else if (arrange === "A-Z") 
        {items.sort((a, b) => mode[a.dataset.id]["Name"].localeCompare(mode[b.dataset.id]["Name"]));} //localecompare compares each element by local lang rules
    else if (arrange === "Z-A") 
        {items.sort((a, b) => mode[b.dataset.id]["Name"].localeCompare(mode[a.dataset.id]["Name"]));}
    items.forEach(item => list.appendChild(item));} //adds items again to list but in different order

//clearing functions to empty after each query
function clear(id)
    {clear2();
    
    let fields = ["id_number", "name", "date1", "date2", "species1", "species2", "affinity", "host",
                "energy_color", "soul_arm", "member1", "member2", "memid1", "memid2", "size", "status"];

    fields.forEach(id => {let element = document.getElementById(id);
        if (element) {element.value = "";}});} //if the element/field doesn't exist in the current search it will just create an empty string

function clear2() {document.getElementById("results").innerHTML = ""; //clears out the results box
                    document.getElementById("none").hidden = true; //hides results
                    IDSres = []; namesres = []; speciesres = []; affinityres = []; 
                    hostres = []; colorsres = []; soulares = []; dateres = []; 
                    membersres = []; memIDsres = []; sizeres = []; 
                    statusres = []; compiled = []; assorted = [];}

//changes the type of search you will be making, ie indiv, group, bounty

let mode = "";
function modeswitch() 
    {console.log("MODE BUTTON WORKED");

    let search = document.getElementById("mode").value;
    let html = "";
    if (search === "Individual") 
        {html = "/DIC/Database/Database_Side_Search.html";
        mode = DIC_IDS} 
    else if (search === "Groups") 
        {html = "/DIC/Database/Database_Side_Search2.html";
        mode = Group_IDS} 
    else if (search === "Bounties") 
        {html = "/DIC/Database/Database_Side_Search3.html";
        mode = Bounty_IDS}

    document.getElementById("results").innerHTML = "";
    document.getElementById("none").hidden = true;
    document.getElementById("activeSearchScript")?.remove(); //? checks if this value exists
    document.getElementById("dic-id-search").innerHTML = ""; //clear

    fetch(html)
        .then(response => response.text())
        .then(data => {document.getElementById("dic-id-search").innerHTML = data;
        document.getElementById("IdSearch").addEventListener("submit", function(event) {event.preventDefault(); mainsearch();}); //shows results/auto sorted by date
        document.getElementById("clearButton").addEventListener("click", function(event) {event.preventDefault(); clear();});})
        .catch((error) => console.error("Error loading" + html, error));
    return mode;}

//the actual meat ie the main search function
let compiled = []; //list of lists
let assorted = []; //list of IDS that belong to each list
function mainsearch()
    {console.log("SEARCH BUTTON WORKED");
    clear2();
    let ID = document.getElementById("id_number")?.value.trim() ?? ""; //??"" gives empty string once ? pings and .trim removes white space from string
    let name = document.getElementById("name")?.value.trim() ?? "";
    let date1 = document.getElementById("date1")?.value.trim() ?? "";
    let date2 = document.getElementById("date2")?.value.trim() ?? "";
    let species1 = document.getElementById("species1")?.value ?? "";
    let species2 = document.getElementById("species2")?.value ?? "";
    let affinity = document.getElementById("affinity")?.value ?? "";
    let host = document.getElementById("host")?.value ?? "";
    let color = document.getElementById("energy_color")?.value ?? "";
    let weapon = document.getElementById("soul_arm")?.value.trim() ?? "";
    let specieslist = [];
    
    let member1 = document.getElementById("member1")?.value.trim() ?? "";
    let member2 = document.getElementById("member2")?.value.trim() ?? "";
    let size = document.getElementById("size")?.value.trim() ?? "";
    let memID1 = document.getElementById("memid1")?.value.trim() ?? "";
    let memID2 = document.getElementById("memid2")?.value.trim() ?? "";
    let memberslist = [];
    let memIDslist = [];
    
    let status = document.getElementById("status")?.value ?? "";

    const list1 = [IDSres, namesres, dateres, speciesres, affinityres, hostres, colorsres, soulares]; //This list ain't changing
    const list2 = [IDSres, namesres, dateres, membersres, memIDsres, sizeres];
    const list3 = [IDSres, namesres, dateres, speciesres, affinityres, hostres, colorsres, soulares, statusres];

    IDfind(ID || null);//that way some inputs can be null if you're not searching for them and no mf breaks my code
    namesort(name || null);
    datesort(date1 || null, date2 || null);

    if (mode === DIC_IDS)
    {if (species1){specieslist.push(species1);}
    if (species2){specieslist.push(species2);}
        if (specieslist.length > 0){speciessort(specieslist);}
    affinitysort(affinity || null);
    hostsort(host || null);
    energycolorsort(color || null);
    soularmsort(weapon || null);
    for (const i of list1) 
        {if (i.length > 0)
            {compiled.push(i);}}} //how to avoid yandeving

    else if (mode === Group_IDS)
    {if (member1){memberslist.push(member1);}
    if (member2){memberslist.push(member2);}
        if (memberslist.length > 0){memberssort(memberslist);}
    if (memID1){memIDslist.push(memID1);}
    if (memID2){memIDslist.push(memID2);}
        if (memIDslist.length > 0){memIDssort(memIDslist);}
    sizesort(size || null);
    for (const i of list2) 
        {if (i.length > 0)
            {compiled.push(i);}}}

    else if (mode === Bounty_IDS)
    {if (species1){specieslist.push(species1);}
    if (species2){specieslist.push(species2);}
        if (specieslist.length > 0){speciessort(specieslist);}
    affinitysort(affinity || null);
    hostsort(host || null);
    energycolorsort(color || null);
    soularmsort(weapon || null);
    statussort(status || null);
    for (const i of list3) 
        {if (i.length > 0)
            {compiled.push(i);}}}
            
    if (compiled.length == 0){document.getElementById("none").hidden = false; //shows no results as it unhides it
        return;}
    assorted = compiled[0].filter(item => compiled.slice(1).every(list => list.includes(item))); //sees if IDs are in every list then appends
        if (assorted.length == 0){document.getElementById("none").hidden = false;}
        else{displayresults();}}
