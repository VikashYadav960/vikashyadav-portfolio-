
fetch('API.JSON')
    .then(res => res.json())
    .then(data => {

        const container = document.getElementById("product-container");
        data.API.forEach(item => {


            let card = document.createElement("div");
            card.classList.add("card");

            let icon=document.createElement('img')
            icon.src=item.icon
            icon.alt=item.name


            let name = document.createElement("h2");
            name.innerText = item.name

            let Level= document.createElement('p')
            Level.innerText= `Level : ${item.level}`;

            let category = document.createElement("h3");
            category.innerText = `Category: ${item.category}`


            let btn = document.createElement("button");
            btn.innerText = "Visit site";

            card.appendChild(icon)
            card.appendChild(name)
            card.appendChild(Level);
            card.appendChild(category)
            card.appendChild(btn);
           

            container.appendChild(card);

        })

    });


