// FILE: doctor/script.js

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !expanded);
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Download CV as PDF
document.getElementById('downloadCV').addEventListener('click', () => {
    generateCVPDF();
});

function generateCVPDF() {
    const cvData = {
        name: 'Dr. Sarah Martinez, MD',
        title: 'Board-Certified Internal Medicine Physician',
        contact: {
            phone: '(555) 012-3456',
            email: 'dr.martinez@example.com',
            address: '123 Medical Plaza, Suite 200, San Francisco, CA 94102'
        },
        summary: 'Board-certified Internal Medicine physician with 12+ years of experience providing comprehensive primary care and preventive medicine. Committed to patient-centered, evidence-based care.',
        education: [
            {
                degree: 'Doctor of Medicine (MD)',
                institution: 'Johns Hopkins University School of Medicine',
                year: '2008-2012',
                honors: 'Graduated with Honors | Alpha Omega Alpha'
            },
            {
                degree: 'Residency - Internal Medicine',
                institution: 'Massachusetts General Hospital',
                year: '2012-2015',
                honors: 'Chief Resident (2014-2015)'
            },
            {
                degree: 'Bachelor of Science in Biology',
                institution: 'Stanford University',
                year: '2004-2008',
                honors: 'Summa Cum Laude'
            }
        ],
        certifications: [
            'American Board of Internal Medicine (ABIM) - Certified 2015, Recertified 2025',
            'Advanced Cardiac Life Support (ACLS)',
            'Basic Life Support (BLS)'
        ],
        memberships: [
            'American College of Physicians (ACP) - Fellow',
            'American Medical Association (AMA)',
            'California Medical Association'
        ],
        specialties: [
            'Primary Care & Preventive Medicine',
            'Chronic Disease Management',
            'Cardiovascular Health',
            'Lifestyle Medicine',
            'Telemedicine'
        ]
    };

    const cvContent = `
${cvData.name}
${cvData.title}

CONTACT INFORMATION
Phone: ${cvData.contact.phone}
Email: ${cvData.contact.email}
Address: ${cvData.contact.address}

PROFESSIONAL SUMMARY
${cvData.summary}

EDUCATION
${cvData.education.map(edu => `
${edu.degree}
${edu.institution}, ${edu.year}
${edu.honors}
`).join('\n')}

BOARD CERTIFICATIONS
${cvData.certifications.map(cert => `• ${cert}`).join('\n')}

PROFESSIONAL MEMBERSHIPS
${cvData.memberships.map(mem => `• ${mem}`).join('\n')}

AREAS OF EXPERTISE
${cvData.specialties.map(spec => `• ${spec}`).join('\n')}

---
This CV is for informational purposes. For detailed credentials and practice information, 
please visit our website or contact our office directly.
`;

    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dr_Sarah_Martinez_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Appointment Form Validation and Submission
const appointmentForm = document.getElementById('appointmentForm');
const formSuccess = document.getElementById('formSuccess');

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('preferredDate').setAttribute('min', today);

// Set maximum date for DOB (no one can be born in the future, max age 120)
const maxDOB = new Date().toISOString().split('T')[0];
const minDOB = new Date();
minDOB.setFullYear(minDOB.getFullYear() - 120);
document.getElementById('dob').setAttribute('max', maxDOB);
document.getElementById('dob').setAttribute('min', minDOB.toISOString().split('T')[0]);

appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    clearErrors();
    
    const isValid = validateAppointmentForm();
    
    if (isValid) {
        submitAppointment();
    }
});

function validateAppointmentForm() {
    let isValid = true;
    
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const dob = document.getElementById('dob');
    const appointmentType = document.getElementById('appointmentType');
    const preferredDate = document.getElementById('preferredDate');
    const preferredTime = document.getElementById('preferredTime');
    const reason = document.getElementById('reason');
    const consent = document.getElementById('consent');
    
    // Validate first name
    if (firstName.value.trim() === '') {
        showError(firstName, 'First name is required');
        isValid = false;
    } else if (firstName.value.trim().length < 2) {
        showError(firstName, 'First name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate last name
    if (lastName.value.trim() === '') {
        showError(lastName, 'Last name is required');
        isValid = false;
    } else if (lastName.value.trim().length < 2) {
        showError(lastName, 'Last name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
       showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    if (phone.value.trim() === '') {
        showError(phone, 'Phone number is required');
        isValid = false;
    } else if (!phoneRegex.test(phone.value.trim()) || phone.value.replace(/\D/g, '').length < 10) {
        showError(phone, 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Validate date of birth
    if (dob.value === '') {
        showError(dob, 'Date of birth is required');
        isValid = false;
    } else {
        const dobDate = new Date(dob.value);
        const today = new Date();
        const age = Math.floor((today - dobDate) / (365.25 * 24 * 60 * 60 * 1000));
        
        if (dobDate > today) {
            showError(dob, 'Date of birth cannot be in the future');
            isValid = false;
        } else if (age > 120) {
            showError(dob, 'Please enter a valid date of birth');
            isValid = false;
        }
    }
    
    // Validate appointment type
    if (appointmentType.value === '') {
        showError(appointmentType, 'Please select an appointment type');
        isValid = false;
    }
    
    // Validate preferred date
    if (preferredDate.value === '') {
        showError(preferredDate, 'Please select a preferred date');
        isValid = false;
    } else {
        const selectedDate = new Date(preferredDate.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showError(preferredDate, 'Please select a future date');
            isValid = false;
        }
    }
    
    // Validate preferred time
    if (preferredTime.value === '') {
        showError(preferredTime, 'Please select a preferred time');
        isValid = false;
    }
    
    // Validate reason
    if (reason.value.trim() === '') {
        showError(reason, 'Please provide a reason for your visit');
        isValid = false;
    } else if (reason.value.trim().length < 10) {
        showError(reason, 'Please provide more details (at least 10 characters)');
        isValid = false;
    }
    
    // Validate consent checkbox
    if (!consent.checked) {
        showError(consent, 'Please consent to receiving appointment reminders');
        isValid = false;
    }
    
    return isValid;
}

function showError(input, message) {
    input.classList.add('error');
    const errorElement = input.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('visible');
    }
}

function clearErrors() {
    const inputs = appointmentForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.classList.remove('error');
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('visible');
        }
    });
    formSuccess.classList.remove('visible');
}

function submitAppointment() {
    // Simulate API call
    const submitButton = appointmentForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    setTimeout(() => {
        formSuccess.textContent = '✓ Thank you! Your appointment request has been received. Our office will contact you within 24 hours to confirm your appointment.';
        formSuccess.classList.add('visible');
        appointmentForm.reset();
        submitButton.disabled = false;
        submitButton.textContent = 'Submit Request';
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Hide success message after 8 seconds
        setTimeout(() => {
            formSuccess.classList.remove('visible');
        }, 8000);
    }, 1000);
}

// Real-time validation for individual fields
const formInputs = appointmentForm.querySelectorAll('input:not([type="checkbox"]), select, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() !== '' || input.hasAttribute('required')) {
            validateSingleField(input);
        }
    });
    
    // Clear error on input
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            input.classList.remove('error');
            const errorElement = input.parentElement.querySelector('.error-message');
            if (errorElement) {
                errorElement.classList.remove('visible');
            }
        }
    });
});

function validateSingleField(input) {
    const errorElement = input.parentElement.querySelector('.error-message');
    
    switch(input.id) {
        case 'firstName':
        case 'lastName':
            if (input.value.trim().length < 2) {
                showError(input, `${input.id === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters`);
            } else {
                input.classList.remove('error');
                if (errorElement) errorElement.classList.remove('visible');
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                showError(input, 'Please enter a valid email address');
            } else {
                input.classList.remove('error');
                if (errorElement) errorElement.classList.remove('visible');
            }
            break;
            
        case 'phone':
            const phoneRegex = /^[\d\s\-\(\)]+$/;
            if (!phoneRegex.test(input.value.trim()) || input.value.replace(/\D/g, '').length < 10) {
                showError(input, 'Please enter a valid phone number');
            } else {
                input.classList.remove('error');
                if (errorElement) errorElement.classList.remove('visible');
            }
            break;
            
        case 'dob':
            if (input.value) {
                const dobDate = new Date(input.value);
                const today = new Date();
                if (dobDate > today) {
                    showError(input, 'Date of birth cannot be in the future');
                } else {
                    input.classList.remove('error');
                    if (errorElement) errorElement.classList.remove('visible');
                }
            }
            break;
            
        case 'preferredDate':
            if (input.value) {
                const selectedDate = new Date(input.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (selectedDate < today) {
                    showError(input, 'Please select a future date');
                } else {
                    input.classList.remove('error');
                    if (errorElement) errorElement.classList.remove('visible');
                }
            }
            break;
            
        case 'reason':
            if (input.value.trim().length < 10 && input.value.trim().length > 0) {
                showError(input, 'Please provide more details (at least 10 characters)');
            } else if (input.value.trim().length >= 10) {
                input.classList.remove('error');
                if (errorElement) errorElement.classList.remove('visible');
            }
            break;
    }
}

// Smooth scroll with offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Format phone number as user types
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            e.target.value = `(${value}`;
        } else if (value.length <= 6) {
            e.target.value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        } else {
            e.target.value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
        }
    }
});