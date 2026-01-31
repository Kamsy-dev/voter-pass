function verifyVoter(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const age = parseFloat(document.getElementById('age').value);
    const result = document.getElementById('result');
    const Id = document.getElementById('id').value;

    if (!Id || !name) {
        result.innerHTML = `
          <h3 style="color: red;">Please fill in all the fields</h3>
        `
    } else if (age < 18) {
        result.innerHTML = `
          <h3>${name} you are a minor</h3>
          <p style="color: red;">You cannot vote</p>
        ` 
    } else if (age >= 18 && age <= 65) {
        result.innerHTML = `
          <h3 >${name} you are an adult</h3>
          <p style="color: rgb(5, 111, 204);">you are eligible to vote</p>
        `
    } else if (age > 65) {
        result.innerHTML = `
           <h3>${name} you are a senior citizen</h3>
           <p style="color: rgba(5, 204, 65, 1);">You can vote</p>
        `
    } else {
        result.innerHTML = `
           <h3 style="color: red;">Invalid Input</h3>
        `
    }
}

document.getElementById('btn').addEventListener('click', verifyVoter)