let workEd = document.getElementById('work')
let projectsEd = document.getElementById('projects')
let submitEd = document.getElementById('submit')
let contactFormEd = document.getElementById('contactForm')

function myWork(){
    projectsEd.scrollIntoView({behavior: "smooth"})
}

function sendMessage(){
    alert ('Thank you! Your message has been sent.')
    contactFormEd.reset()
}