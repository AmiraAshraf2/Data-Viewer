let handleUsers = async ()=>{
      let url = await fetch('https://jsonplaceholder.typicode.com/users')
    let apidata = await url.json()
    const th = document.getElementById("pt")
    const t = document.getElementById("ut")
    th.style.display = "none"
    t.style.display = "block"
    const table = document.getElementById('userT')
    table.innerHTML =""
    apidata.forEach(element => {
        const tr = document.createElement('tr')
        const tdId = document.createElement('td')
        const tdName = document.createElement('td')
        tdId.innerText = element.id
        tdName.innerText = element.name
        tr.appendChild(tdId)
        tr.appendChild(tdName)
        table.appendChild(tr)
    });
}

let handlePosts = async ()=>{
      let url = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
    let apidata = await url.json()
    const th = document.getElementById("ut")
    th.style.display = "none"
    const t = document.getElementById("pt")
    t.style.display = "block"
    const table = document.getElementById('postT')
    table.innerHTML =""
    apidata.forEach(element => {
        const tr = document.createElement('tr')
        const tduserId = document.createElement('td')
        const tdId = document.createElement('td')
        const tdTitle = document.createElement('td')
        const tdbody = document.createElement('td')
        tduserId.innerText = element.userId
        tdId.innerText = element.id
        tdTitle.innerText = element.title
        tdbody.innerText = element.body
        tr.appendChild(tduserId)
        tr.appendChild(tdId)
        tr.appendChild(tdTitle)
        tr.appendChild(tdbody)
        table.appendChild(tr)
    });
}



// all posts = https://jsonplaceholder.typicode.com/posts?_limit=10

// all users = https://jsonplaceholder.typicode.com/users
