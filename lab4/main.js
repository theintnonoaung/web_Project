const schools = [
 { id: 1, name: "Bangkok School", province: "Bangkok", students: 850 },
 { id: 2, name: "Chiang Mai School", province: "Chiang Mai", students: 1200 },
 { id: 3, name: "Phuket School", province: "Phuket", students: 600 },
 { id: 4, name: "Bangkok Science School", province: "Bangkok", students: 1500 },
 { id: 5, name: "Khon Kaen School", province: "Khon Kaen", students: 950 }
];

const pageTitle = document.querySelector("#pageTitle");
const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");
const resetButton = document.querySelector("#resetButton");
const resultCount = document.querySelector("#resultCount");
const schoolList = document.querySelector("#schoolList");

pageTitle.textContent = "Interactive School Directory";

searchInput.textContent = "School Names";

searchButton.textContent = "Click";

resetButton.textContent = "Reset";


//const school = schools[0];
//const schoolDiv = new document.createElement("div");
//schoolDiv.classList.add("school");
//schoolDiv.textContent = `${school.name} - ${school.province} - ${school.studentnumber}`;

function renderSchools(data){
    schoolList.innerHTML ="";
    for (const school of data) {
        const div = document.createElement("div");
        div.classList.add("school");
        div.textContent = `${school.name} - ${school.province}`;
        schoolList.appendChild(div);
    }
    resultCount.textContent = `${data.length} school(s) found`;
}
searchButton.addEventListener("click", () => {
    const keyword = searchInput.value.toLowerCase();
    const filteredSchools = schools.filter((schools) =>
        schools.name.toLowerCase().includes(keyword),
)
renderSchools(filteredSchools);

});

resetButton.addEventListener("click", ()=> {
    searchInput.value = "";
    renderSchools(schools);
})

// searchInput.addEventListener("input", ()=>{
//     const keyword = searchInput.value.toLowerCase();
//     const filteredSchools = schools.filter((schools) =>
//         schools.name.toLowerCase().includes(keyword),
// )
// renderSchools(filteredSchools);
// });
searchInput.addEventListener('input', applyFilters);

const option = document.querySelector("#provinceFilter");
option.addEventListener("change", ()=> {
    const provinceValue = option.value;
    if(provinceValue == ""){
        renderSchools(schools);
    }
    else{
        const filteredSchools = schools.filter((schools) => {
            return schools.province === provinceValue;
        }
    )
    renderSchools(filteredSchools);
    }
});

function applyFilters(){
    const keyword = searchInput.value.toLowerCase();
    let filteredSchools = schools;
    filteredSchools = schools.filter((schools) => {
            return  schools.name.toLowerCase().includes(keyword)
    },
)

    
    const provinceValue = option.value;
    if(provinceValue !== ""){

        filteredSchools = schools.filter((schools) => {
            return schools.province === provinceValue;
        })
    }
    
    renderSchools(filteredSchools)


}
