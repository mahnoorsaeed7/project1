document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {

            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            if (name && email ) {
                alert('Thank you for contacting us ' + name + '!' + email + '😊');
                contactForm.reset();
            }
            else {
                alert('please fill the form');
           
        }   
     });

    }
    console.log('Mahnoor portfolio loaded');

});








