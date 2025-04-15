const firstname = document.getElementById('firstname');
const surname = document.getElementById('surname');
const emailaddress = document.getElementById('emailaddress');
const phonenumber = document.getElementById('phonenumber');
const enquiry = document.getElementById('enquiry');
const form = document.getElementById('Cnt_Us');

const firstnameError = document.getElementById('firstnameError');
const surnameError = document.getElementById('surnameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const enquiryError = document.getElementById('enquiryError');
const successMessage = document.getElementById('successMessage');

const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.value = '';
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    let hasError = false;

    firstnameError.innerText = '';
    surnameError.innerText = '';
    emailError.innerText = '';
    phoneError.innerText = '';
    enquiryError.innerText = '';
    successMessage.style.display = 'none';

    if (!firstname.value.trim()) {
        firstnameError.innerText = 'First name is required';
        hasError = true;
    }
    if (!surname.value.trim()) {
        surnameError.innerText = 'Surname is required';
        hasError = true;
    }
    if (!emailaddress.value.trim()) {
        emailError.innerText = 'Email Address is required';
        hasError = true;
    }
    if (phonenumber.value.length !== 10) {
        phoneError.innerText = 'Phone number should be exactly 10 digits';
        hasError = true;
    }
    if (!enquiry.value.trim()) {
        enquiryError.innerText = 'Enquiry is required';
        hasError = true;
    }

    if (hasError) {
        return; 
    } else {
        successMessage.style.display = 'block';

        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);

        form.reset();
    }
});


function filterMenu() {
    const query = document.getElementById('search').value.toLowerCase();
    const items = document.querySelectorAll('.column');
    const errorMessage = document.getElementById('error-message');
    let matchFound = false;

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        
        
        if (text.includes(query)) {
            item.style.display = '';
            item.classList.add('highlight');

            
            setTimeout(() => {
                item.classList.remove('highlight');
            }, 1000);

            
            if (!matchFound) {
                item.scrollIntoView({ behavior: "smooth", block: "center" });
                matchFound = true;
            }
        } else {
            item.style.display = 'none'; 
        }
    });

   
    if (!matchFound) {
        errorMessage.style.display = 'block';
    } else {
        errorMessage.style.display = 'none';
    }
}


