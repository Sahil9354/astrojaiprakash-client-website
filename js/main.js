/* ===============================
   SERVICE CARD CLICK
================================ */
document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("click", () => {
    const link = card.dataset.link;
    if (link) window.location.href = link;
  });
});

/* ===============================
   HAMBURGER TOGGLE
==============a================== */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

/* ===============================
   MOBILE DROPDOWN TAP
================================ */
document.querySelectorAll(".dropdown > a").forEach(link => {
  link.addEventListener("click", e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      link.parentElement.classList.toggle("active");
    }
  });
});

/* ===============================
   HERO TEXT LETTER ANIMATION
================================ */
const heroTextEl = document.getElementById("heroText");

if (heroTextEl) {
  const text = heroTextEl.innerText.trim();
  heroTextEl.innerHTML = "";

  [...text].forEach(char => {
    const span = document.createElement("span");
    span.innerHTML = char === " " ? "&nbsp;" : char;
    heroTextEl.appendChild(span);
  });
}

  function shareThought(button) {
    const text = button.getAttribute("data-text");
    const pageUrl = window.location.href;

    if (navigator.share) {
      navigator.share({
        title: "Community Thought – Pandit Ji",
        text: text,
        url: pageUrl
      })
      .catch(err => console.log("Share cancelled", err));
    } else {
      // Fallback for desktop browsers
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + " " + pageUrl)}`;
      window.open(whatsappUrl, "_blank");
    }
  }
  
  const whatsappLink = 'https://wa.me/message/6VZSBCOZRIIHN1';

        // Modal Functions
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }

        // Format date for WhatsApp message
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
        }

        // Format time for WhatsApp message
        function formatTime(timeString) {
            const [hours, minutes] = timeString.split(':');
            const hour = parseInt(hours);
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const formattedHour = hour % 12 || 12;
            return `${formattedHour}:${minutes} ${ampm}`;
        }

        // Send to WhatsApp
        function sendToWhatsApp(formData, formType) {
            const message = `
🔱 *Shiv Shakti Jyotish Kendra* 🔱

📋 *Form Type:* ${formType}

👤 *Name:* ${formData.name}
⚥ *Gender:* ${formData.gender}
📅 *Date of Birth:* ${formatDate(formData.dob)}
⏰ *Time of Birth:* ${formatTime(formData.tob)}
📍 *Place of Birth:* ${formData.pob}

_Generated from Website Form_
            `.trim();

            const encodedMessage = encodeURIComponent(message);
            window.open(`${whatsappLink}?text=${encodedMessage}`, '_blank');
        }

        // Current step tracking
        let currentStep = 1;

        // Navigate between steps
        function goToStep(stepNumber) {
            // Validate step 1 before moving to step 2
            if (stepNumber === 2) {
                if (!validateStep1()) {
                    return;
                }
            }

            // Hide all steps
            document.querySelectorAll('.form-step').forEach(step => {
                step.classList.remove('active');
            });

            // Show selected step
            document.getElementById('step' + stepNumber).classList.add('active');

            // Update step indicators
            document.querySelectorAll('.step').forEach((step, index) => {
                step.classList.remove('active', 'completed');
                if (index + 1 < stepNumber) {
                    step.classList.add('completed');
                } else if (index + 1 === stepNumber) {
                    step.classList.add('active');
                }
            });

            // Update final amount in step 2
            if (stepNumber === 2) {
                const service = document.getElementById('service').value;
                const finalAmount = document.getElementById('finalAmount');
                
                if (service.includes('500')) {
                    finalAmount.textContent = '₹ 500/-';
                    document.getElementById('payment-screenshot').required = true;
                } else {
                    finalAmount.textContent = 'To be discussed';
                    document.getElementById('payment-screenshot').required = false;
                    // Hide payment section for "Others"
                    document.getElementById('paymentSection').style.opacity = '0.6';
                }
            }

            currentStep = stepNumber;
            
            // Scroll to top of form
            document.querySelector('.right-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Validate Step 1
        function validateStep1() {
            const service = document.getElementById('service').value;
            const name = document.getElementById('unified-name').value.trim();
            const gender = document.querySelector('#unifiedForm input[name="gender"]:checked');

            if (!service) {
                alert('Please select a service.');
                document.getElementById('service').focus();
                return false;
            }

            if (!name) {
                alert('Please enter your name.');
                document.getElementById('unified-name').focus();
                return false;
            }

            if (!gender) {
                alert('Please select your gender.');
                return false;
            }

            return true;
        }

        // Update price and show payment section based on service selection
        function updatePrice() {
            const service = document.getElementById('service').value;
            const priceDisplay = document.getElementById('priceDisplay');
            const priceAmount = document.getElementById('priceAmount');

            if (service === '') {
                priceDisplay.style.display = 'none';
            } else if (service === 'Others') {
                priceDisplay.style.display = 'block';
                priceAmount.textContent = 'Contact for pricing';
            } else {
                priceDisplay.style.display = 'block';
                priceAmount.textContent = '₹ 500/-';
            }
        }

        // Display selected file name
        function displayFileName(input) {
            const fileNameDisplay = document.getElementById('fileNameDisplay');
            const fileName = document.getElementById('fileName');
            
            if (input.files && input.files[0]) {
                fileName.textContent = input.files[0].name;
                fileNameDisplay.classList.add('active');
            } else {
                fileNameDisplay.classList.remove('active');
            }
        }

        // Display selected file name for modals
        function displayModalFileName(modalType, input) {
            const prefix = modalType === 'payment' ? 'pay' : 'kun';
            const fileNameDisplay = document.getElementById(prefix + 'FileNameDisplay');
            const fileName = document.getElementById(prefix + 'FileName');
            
            if (input.files && input.files[0]) {
                fileName.textContent = input.files[0].name;
                fileNameDisplay.classList.add('active');
            } else {
                fileNameDisplay.classList.remove('active');
            }
        }

        // Navigate between steps in modals
        function goToModalStep(modalType, stepNumber) {
            const prefix = modalType === 'payment' ? 'pay' : 'kun';
            
            // Validate step 1 before moving to step 2
            if (stepNumber === 2) {
                if (!validateModalStep1(modalType)) {
                    return;
                }
            }

            // Hide all steps in this modal
            document.getElementById(prefix + '-step1').classList.remove('active');
            document.getElementById(prefix + '-step2').classList.remove('active');

            // Show selected step
            document.getElementById(prefix + '-step' + stepNumber).classList.add('active');

            // Update step indicators
            document.getElementById(prefix + '-step-indicator-1').classList.remove('active', 'completed');
            document.getElementById(prefix + '-step-indicator-2').classList.remove('active', 'completed');
            
            if (stepNumber === 1) {
                document.getElementById(prefix + '-step-indicator-1').classList.add('active');
            } else {
                document.getElementById(prefix + '-step-indicator-1').classList.add('completed');
                document.getElementById(prefix + '-step-indicator-2').classList.add('active');
            }
        }

        // Validate modal Step 1
        function validateModalStep1(modalType) {
            const prefix = modalType === 'payment' ? 'pay' : 'kun';
            
            const name = document.getElementById(prefix + '-name').value.trim();
            const gender = document.querySelector('#' + modalType + 'Modal input[name="gender"]:checked');

            if (!name) {
                alert('Please enter your name.');
                document.getElementById(prefix + '-name').focus();
                return false;
            }

            if (!gender) {
                alert('Please select your gender.');
                return false;
            }

            return true;
        }

        // Unified Form Handler
        document.getElementById('unifiedForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const service = document.getElementById('service').value;
            const paymentScreenshot = document.getElementById('payment-screenshot').files[0];

            const formData = {
                service: service,
                name: document.getElementById('unified-name').value,
                gender: document.querySelector('#unifiedForm input[name="gender"]:checked')?.value,
                dob: document.getElementById('unified-dob').value,
                tob: document.getElementById('unified-tob').value,
                pob: document.getElementById('unified-pob').value
            };

            if (!formData.gender) {
                alert('Please select gender.');
                return;
            }

            // Create detailed WhatsApp message
            let message = `
🔱 *Shiv Shakti Jyotish Kendra* 🔱

📋 *Service:* ${formData.service}
💰 *Fee:* ${formData.service.includes('500') ? '₹ 500/-' : 'To be discussed'}

👤 *Name:* ${formData.name}
⚥ *Gender:* ${formData.gender}`;

            if (formData.dob) {
                message += `
📅 *Date of Birth:* ${formatDate(formData.dob)}`;
            }

            if (formData.tob) {
                message += `
⏰ *Time of Birth:* ${formatTime(formData.tob)}`;
            }

            if (formData.pob) {
                message += `
📍 *Place of Birth:* ${formData.pob}`;
            }

            if (service.includes('500') && paymentScreenshot) {
                message += `

💳 *Payment Status:* Screenshot uploaded
✅ *Payment Method:* UPI (9910430260@pz or jpshashtri.jd@ybl)
📸 *Screenshot:* ${paymentScreenshot.name}`;
            }

            message += `

_Generated from Website Form_`;

            const encodedMessage = encodeURIComponent(message.trim());
            window.open(`${whatsappLink}?text=${encodedMessage}`, '_blank');
            
            // Show success message
            alert('✅ Your details have been sent successfully!\n\nWe will contact you shortly on WhatsApp.');
            
            // Reset form and go back to step 1
            this.reset();
            updatePrice();
            goToStep(1);
        });

        // Horoscope Form Handler (keeping for modal compatibility)
        // Horoscope Form Handler (keeping for modal compatibility)
        const horoscopeForm = document.getElementById('horoscopeForm');
        if (horoscopeForm) {
            horoscopeForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('name').value,
                    gender: document.querySelector('input[name="gender"]:checked').value,
                    dob: document.getElementById('dob').value,
                    tob: document.getElementById('tob').value,
                    pob: document.getElementById('pob').value
                };

                sendToWhatsApp(formData, 'Predict Horoscope');
                this.reset();
            });
        }

        // Payment Form Handler
        document.getElementById('paymentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const paymentScreenshot = document.getElementById('pay-screenshot').files[0];

            const formData = {
                service: 'Horoscope - Rs. 500',
                name: document.getElementById('pay-name').value,
                gender: document.querySelector('#paymentModal input[name="gender"]:checked')?.value,
                dob: document.getElementById('pay-dob').value,
                tob: document.getElementById('pay-tob').value,
                pob: document.getElementById('pay-pob').value
            };

            if (!formData.gender) {
                alert('Please select gender.');
                return;
            }

            // Create WhatsApp message
            let message = `
🔱 *Shiv Shakti Jyotish Kendra* 🔱

📋 *Service:* Horoscope
💰 *Fee:* ₹ 500/-

👤 *Name:* ${formData.name}
⚥ *Gender:* ${formData.gender}`;

            if (formData.dob) {
                message += `
📅 *Date of Birth:* ${formatDate(formData.dob)}`;
            }

            if (formData.tob) {
                message += `
⏰ *Time of Birth:* ${formatTime(formData.tob)}`;
            }

            if (formData.pob) {
                message += `
📍 *Place of Birth:* ${formData.pob}`;
            }

            if (paymentScreenshot) {
                message += `

💳 *Payment Status:* Screenshot uploaded
✅ *Payment Method:* UPI (9910430260@pz or jpshashtri.jd@ybl)
📸 *Screenshot:* ${paymentScreenshot.name}`;
            }

            message += `

_Generated from Website Form_`;

            const encodedMessage = encodeURIComponent(message.trim());
            window.open(`${whatsappLink}?text=${encodedMessage}`, '_blank');
            
            alert('✅ Your details have been sent successfully!\n\nWe will contact you shortly on WhatsApp.');
            this.reset();
            goToModalStep('payment', 1);
            closeModal('paymentModal');
        });

        // Kundali Form Handler
        document.getElementById('kundaliForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const kundaliScreenshot = document.getElementById('kun-screenshot').files[0];

            const formData = {
                service: 'Kundali - Rs. 500',
                name: document.getElementById('kun-name').value,
                gender: document.querySelector('#kundaliModal input[name="gender"]:checked')?.value,
                dob: document.getElementById('kun-dob').value,
                tob: document.getElementById('kun-tob').value,
                pob: document.getElementById('kun-pob').value
            };

            if (!formData.gender) {
                alert('Please select gender.');
                return;
            }

            // Create WhatsApp message
            let message = `
🔱 *Shiv Shakti Jyotish Kendra* 🔱

📋 *Service:* Kundali
💰 *Fee:* ₹ 500/-

👤 *Name:* ${formData.name}
⚥ *Gender:* ${formData.gender}`;

            if (formData.dob) {
                message += `
📅 *Date of Birth:* ${formatDate(formData.dob)}`;
            }

            if (formData.tob) {
                message += `
⏰ *Time of Birth:* ${formatTime(formData.tob)}`;
            }

            if (formData.pob) {
                message += `
📍 *Place of Birth:* ${formData.pob}`;
            }

            if (kundaliScreenshot) {
                message += `

💳 *Payment Status:* Screenshot uploaded
✅ *Payment Method:* UPI (9910430260@pz or jpshashtri.jd@ybl)
📸 *Screenshot:* ${kundaliScreenshot.name}`;
            }

            message += `

_Generated from Website Form_`;

            const encodedMessage = encodeURIComponent(message.trim());
            window.open(`${whatsappLink}?text=${encodedMessage}`, '_blank');
            
            alert('✅ Your details have been sent successfully!\n\nWe will contact you shortly on WhatsApp.');
            this.reset();
            goToModalStep('kundali', 1);
            closeModal('kundaliModal');
        });

        // Keyboard accessibility for modals
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const activeModal = document.querySelector('.modal.active');
                if (activeModal) {
                    activeModal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
