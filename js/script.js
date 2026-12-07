const menuBtn = document.querySelector('#menu-btn');
const nav = document.querySelector('#nav');

menuBtn.addEventListener('click', function () {
    nav.classList.toggle('open');
});

const questions = document.querySelectorAll('.question');

for (const q of questions) {
    q.addEventListener('click', function () {
        q.nextElementSibling.classList.toggle('show');
    });
}

const moreButtons = document.querySelectorAll('.more-btn');

for (const b of moreButtons) {
    b.addEventListener('click', function () {
        const details = b.nextElementSibling;
        details.classList.toggle('show');
        if (details.classList.contains('show')) {
            b.textContent = 'Hide Details';
        } else {
            b.textContent = 'More Details';
        }
    });
}

const typed = document.querySelector('#typed');

if (typed) {
    const words = ['Health Insurance', 'Life Insurance', 'Mutual Funds', 'Retirement Planning'];
    let w = 0;
    let c = 0;

    function type() {
        typed.textContent = words[w].slice(0, c);
        if (c < words[w].length) {
            c++;
            setTimeout(type, 100);
        } else {
            setTimeout(function () {
                c = 0;
                w = (w + 1) % words.length;
                type();
            }, 1500);
        }
    }
    type();
}

const tText = document.querySelector('#t-text');

if (tText) {
    const tName = document.querySelector('#t-name');
    const tRole = document.querySelector('#t-role');
    const testimonials = [
        { name: 'Rajesh Verma', role: 'Business Owner, Raipur', text: '"Kuber Retire Rich ne meri retirement planning aur life insurance portfolio ko bahut achhe se structure kiya. Professional guidance aur timely support ke liye main puri team ko recommend karta hoon."' },
        { name: 'Neha Sharma', role: 'Working Professional', text: '"Mutual fund investment aur health insurance selection mein mujhe clear guidance mili. Team har query ka quick response deti hai aur process bahut smooth raha."' },
        { name: 'Amit Agrawal', role: 'Entrepreneur', text: '"Financial planning ke liye reliable partner chahiye toh Kuber Retire Rich best choice hai. Long-term wealth creation aur family protection dono ke liye excellent advice mila."' },
        { name: 'Sunita Patel', role: 'Retired Government Employee', text: '"Retirement corpus aur pension planning ke liye mujhe personalized solutions mile. Ab future ko lekar kaafi confident feel karti hoon."' }
    ];
    let index = 0;

    function showTestimonial() {
        tText.textContent = testimonials[index].text;
        tName.textContent = testimonials[index].name;
        tRole.textContent = testimonials[index].role;
    }

    document.querySelector('#next-btn').addEventListener('click', function () {
        index = (index + 1) % testimonials.length;
        showTestimonial();
    });

    document.querySelector('#prev-btn').addEventListener('click', function () {
        index = (index - 1 + testimonials.length) % testimonials.length;
        showTestimonial();
    });

    showTestimonial();
}
