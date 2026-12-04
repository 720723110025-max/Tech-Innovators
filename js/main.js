function bookHotel(hotelName, phoneNumber) {
        alert(`📍 To book ${hotelName}, please call 📞 ${phoneNumber}`);

        document.getElementById('interest').value = 'Hotel Booking';
        document.getElementById('message').value = `I'm interested in booking ${hotelName}.`;

        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }

    function submitForm(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        if (!name || !email) {
            alert('❌ Please fill all required fields!');
            return false;
        }

        document.getElementById('formSuccess').style.display = 'block';
        document.getElementById('formSuccess').innerHTML = '<i class="fas fa-check-circle"></i> Thank you ' + name + '! Your inquiry has been sent.';

        document.getElementById('bookingForm').reset();

        setTimeout(() => {
            document.getElementById('formSuccess').style.display = 'none';
        }, 5000);

        return false;
    }

    function subscribeNewsletter() {
        const emailInput = document.getElementById('newsletterEmail');
        if (!emailInput.checkValidity()) {
            emailInput.reportValidity();
            return;
        }

        alert('Thank you for subscribing!');
        emailInput.value = '';
    }

    document.addEventListener('DOMContentLoaded', function() {
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        document.querySelectorAll('.btn-book').forEach(button => {
            button.addEventListener('click', function() {
                bookHotel(this.dataset.hotel, this.dataset.phone);
            });
        });

        document.getElementById('bookingForm').addEventListener('submit', submitForm);
        document.getElementById('subscribeButton').addEventListener('click', subscribeNewsletter);

        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', function() {
                const menu = document.getElementById('navbarNav');
                if (window.bootstrap && menu.classList.contains('show')) {
                    bootstrap.Collapse.getOrCreateInstance(menu).hide();
                }
            });
        });

        const galleryDescriptions = {
            'Kanyakumari Sunset': {
                english: 'Kanyakumari is known for sunrise and sunset views at the meeting point of the Arabian Sea, the Bay of Bengal, and the Indian Ocean.',
                tamil: 'அரபிக்கடல், வங்காள விரிகுடா மற்றும் இந்தியப் பெருங்கடல் சங்கமிக்கும் கன்னியாகுமரி, சூரிய உதயம் மற்றும் அஸ்தமனக் காட்சிகளுக்குப் புகழ்பெற்றது.'
            },
            'Thiruvalluvar Statue': {
                english: 'This 133-foot statue honors the Tamil poet Thiruvalluvar and his enduring work, the Thirukkural.',
                tamil: '133 அடி உயரமுள்ள இந்தச் சிலை, தமிழ்ப் புலவர் திருவள்ளுவரையும் அவரது அழியாப் படைப்பான திருக்குறளையும் போற்றுகிறது.'
            },
            'Vivekananda Rock': {
                english: 'The Vivekananda Rock Memorial stands on an offshore rock where Swami Vivekananda is believed to have meditated in 1892.',
                tamil: '1892-ஆம் ஆண்டு சுவாமி விவேகானந்தர் தியானம் செய்ததாகக் கருதப்படும் கடல்பாறையில் விவேகானந்தர் பாறை நினைவகம் அமைந்துள்ளது.'
            },
            'Temple': {
                english: 'Kumari Amman Temple is a historic seaside shrine dedicated to Goddess Kanyakumari and an important local place of worship.',
                tamil: 'குமரி அம்மன் கோவில், கன்னியாகுமரி அம்மனுக்கு அர்ப்பணிக்கப்பட்ட வரலாற்றுச் சிறப்புமிக்க கடற்கரைக் கோவிலும் முக்கிய வழிபாட்டுத் தலமுமாகும்.'
            },
            'Gandhi Memorial': {
                english: 'The Gandhi Memorial commemorates Mahatma Gandhi. His ashes were kept here before immersion in the sea.',
                tamil: 'மகாத்மா காந்தியின் நினைவாக இந்த நினைவகம் அமைக்கப்பட்டுள்ளது. கடலில் கரைக்கும் முன்பு அவரது அஸ்தி இங்கு வைக்கப்பட்டிருந்தது.'
            },
            'Beach': {
                english: 'Kanyakumari Beach offers views of the rocky shoreline and the meeting of three seas, with memorable sunrise and sunset scenes.',
                tamil: 'பாறைகள் நிறைந்த கடற்கரையையும் மூன்று கடல்கள் சங்கமிக்கும் காட்சியையும் காணும் கன்னியாகுமரி கடற்கரை, அழகிய சூரிய உதயம் மற்றும் அஸ்தமனக் காட்சிகளுக்கும் பெயர் பெற்றது.'
            }
        };

        const galleryModalElement = document.getElementById('galleryDetailModal');
        const galleryModal = bootstrap.Modal.getOrCreateInstance(galleryModalElement);
        document.getElementById('galleryDetailClose').addEventListener('click', function() {
            galleryModal.hide();
        });

        document.querySelectorAll('.gallery-item').forEach(item => {
            const openGalleryDetails = function() {
                const image = item.querySelector('img');
                const title = item.querySelector('.gallery-overlay h5').textContent.trim();
                const description = galleryDescriptions[image.alt];

                if (!description) {
                    return;
                }

                document.getElementById('galleryDetailTitle').textContent = title;
                const detailImage = document.getElementById('galleryDetailImage');
                detailImage.src = image.currentSrc || image.src;
                detailImage.alt = image.alt;
                document.getElementById('galleryDetailEnglish').textContent = description.english;
                document.getElementById('galleryDetailTamil').textContent = description.tamil;
                galleryModal.show();
            };

            item.addEventListener('click', openGalleryDetails);
            item.addEventListener('keydown', function(event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openGalleryDetails();
                }
            });
        });

        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55%', threshold: 0 });
        sections.forEach(section => observer.observe(section));

        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('error', function() {
                this.onerror = null;
                this.src = 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=600';
            });
        });
    });
