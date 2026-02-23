const url = 'http://localhost:3000/users';


async function getUsers() {
    const tbody = document.getElementById('corpsTableau');
    try {
        const req = await fetch(url);
        const users = await req.json();
        
        tbody.innerHTML = "";
        users.forEach(user => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${user.prenom}</td>
                <td>${user.nom}</td>
                <td>${user.email}</td>
                <td>${user.telephone}</td>
                <td>
                    <button onclick="supprimerUser(${user.id})">Supprimer</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error("Erreur d'affichage :", err);
    }
}


document.getElementById('btnEnregistrer').onclick = async function(e) {
    e.preventDefault();

    const nouveau = {
        prenom: document.getElementById('prenom').value,
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('tel').value,
        password: document.getElementById('pass').value
    };


    await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nouveau)
    });

    alert("Utilisateur enregistré !");
    getUsers(); 
};
getUsers();