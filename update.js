const html = document.getElementById('textContent');
var texts = '';

async function load(){
    const csvFile = await fetch('./note.csv');
    const csvtext = await csvFile.text();
    const rows = csvtext.split('\n');
    const csvContent = rows.map((rows) => {
        const column = rows.split(',');
        return{
            日付: column[0],
            内容: column[1]
        }
    })
    csvContent.shift();
    csvContent.sort((a,b) => new Date(b.日付) - new Date(a.日付));
    for(const Intext of csvContent){
        texts += `
            <div class="texts">
                <p>${Intext.内容}</p>
                <p class="date">${Intext.日付}</p>
            </div>`
    }
    html.innerHTML = texts;
}

load();