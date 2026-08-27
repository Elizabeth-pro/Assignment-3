 const images = [
      { src: 'https://images.unsplash.com/photo-14779858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80', text: 'City Skyline at Night' },
      { src: 'https://images.unsplash.com/photo-14498249139824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=80', text: 'Busy City Streets' },
      { src: 'https://cdn.coverr.co/videos/coverr-city-traffic-at-night-1289/1080p.mp4', text: 'City at Night' }
    ];

    let currentIndex = 0;
    const slideImage = document.getElementById('slideImage');
    const caption = document.getElementById('caption');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
      currentIndex = (index + images.length) % images.length;
      slideImage.src = images[currentIndex].src;
      caption.textContent = images[currentIndex].text;
      dots.forEach(function(dot, dotIndex) { dot.classList.toggle('active', dotIndex === currentIndex); });
    }

    document.getElementById('next').addEventListener('click', function() { showSlide(currentIndex + 1); });
    document.getElementById('previous').addEventListener('click', function() { showSlide(currentIndex - 1); });
    dots.forEach(function(dot) { dot.addEventListener('click', function() { showSlide(Number(dot.dataset.slide)); }); });
    setInterval(function() { showSlide(currentIndex + 1); }, 5000);
    