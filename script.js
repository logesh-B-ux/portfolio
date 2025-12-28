let tablink = document.getElementsByClassName("tablinks");
let tabcontent = document.getElementsByClassName("tabcontent");

function opentab(tab,el){
    for(tablinked of tablink){
        tablinked.classList.remove("activelink");
    }
    for(tabcontents of tabcontent){
        tabcontents.classList.remove("activetab");
    }
    el.classList.add("activelink");
    document.getElementById(tab).classList.add("activetab");
}
