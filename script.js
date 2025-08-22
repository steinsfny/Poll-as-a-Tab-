// Static page functionality - no Disqus integration
document.addEventListener('DOMContentLoaded', function() {
    // Add mobile menu toggle functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // Handle mobile dropdown menus
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        
        if (window.innerWidth <= 768) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                // Simple toggle for mobile dropdowns
                this.classList.toggle('active');
            });
        }
    });
    
    // Search form handling
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const searchTerm = this.value.trim();
                
                if (searchTerm) {
                    // In a real implementation, this would redirect to search results
                    alert('Search functionality would be implemented here. Search term: ' + searchTerm);
                }
            }
        });
    }
    
    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .tag');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click tracking for analytics (mock)
    const trackClick = (element, event) => {
        console.log(`Clicked: ${event} on ${element}`);
        // In a real implementation, this would send data to analytics
    };
    
    // Track article tag clicks
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.preventDefault();
            trackClick(this.textContent, 'tag_click');
            alert(`Tag clicked: ${this.textContent}`);
        });
    });
    
    // Track navigation clicks
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            trackClick(this.textContent, 'nav_click');
            alert(`Navigation clicked: ${this.textContent}`);
        });
    });
    
    // Track sidebar video player interactions
    const videoPlayer = document.querySelector('.video-player');
    if (videoPlayer) {
        videoPlayer.addEventListener('click', function(e) {
            e.preventDefault();
            trackClick('video_player', 'video_click');
            alert('Video player clicked - would open video in real implementation');
        });
    }
    
    // Track popular posts clicks
    const popularPosts = document.querySelectorAll('.post-item');
    popularPosts.forEach(post => {
        post.addEventListener('click', function(e) {
            e.preventDefault();
            const title = this.querySelector('.post-overlay span').textContent;
            trackClick(title, 'popular_post_click');
            alert(`Popular post clicked: ${title}`);
        });
    });

    // Tab switching functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab + '-tab').classList.add('active');
            
            // Track tab click
            trackClick(targetTab, 'tab_click');
        });
    });

    // Poll functionality
    const pollSubmitBtn = document.querySelector('.poll-submit-btn');
    const pollOptions = document.querySelectorAll('.poll-option input[type="radio"]');

    if (pollSubmitBtn) {
        pollSubmitBtn.addEventListener('click', function() {
            const selectedOption = document.querySelector('input[name="cfb-pregame"]:checked');
            
            if (selectedOption) {
                const optionText = selectedOption.parentElement.querySelector('.option-text').textContent;
                trackClick(optionText, 'poll_vote');
                alert(`Vote submitted for: ${optionText}`);
                
                // Disable submit button after voting
                this.disabled = true;
                this.textContent = 'Vote Submitted';
                this.style.background = '#28a745';
            } else {
                alert('Please select an option before submitting.');
            }
        });
    }

    // Poll option selection tracking
    pollOptions.forEach(option => {
        option.addEventListener('change', function() {
            const optionText = this.parentElement.querySelector('.option-text').textContent;
            trackClick(optionText, 'poll_option_selected');
        });
    });
    
    // Add reading progress indicator
    const createReadingProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #ff4757, #ff6b6b);
            z-index: 10000;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    };
    
    createReadingProgress();
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-bar input');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape to close dropdowns
        if (e.key === 'Escape') {
            const activeDropdowns = document.querySelectorAll('.dropdown a.active');
            activeDropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
    
    // Add performance monitoring
    window.addEventListener('load', function() {
        // Simulate performance metrics
        setTimeout(() => {
            console.log('Page loaded successfully');
            console.log('Static mockup ready');
        }, 1000);
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add lazy loading for images
    const images = document.querySelectorAll('img[src*="placeholder"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease-in-out';
                
                // Simulate image loading
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 200);
                
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Add social media sharing functionality
    const addShareButtons = () => {
        const articleContent = document.querySelector('.article-content');
        if (articleContent) {
            const shareSection = document.createElement('div');
            shareSection.className = 'share-section';
            shareSection.style.cssText = `
                margin: 30px 0;
                padding: 20px;
                background: #f8f9fa;
                border-radius: 8px;
                text-align: center;
            `;
            
            shareSection.innerHTML = `
                <h4 style="margin-bottom: 15px; color: #333;">Share this article:</h4>
                <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="shareOnTwitter()" style="padding: 8px 16px; background: #1da1f2; color: white; border: none; border-radius: 4px; cursor: pointer;">Twitter</button>
                    <button onclick="shareOnFacebook()" style="padding: 8px 16px; background: #4267b2; color: white; border: none; border-radius: 4px; cursor: pointer;">Facebook</button>
                    <button onclick="copyLink()" style="padding: 8px 16px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer;">Copy Link</button>
                </div>
            `;
            
            articleContent.appendChild(shareSection);
        }
    };
    
    addShareButtons();
});

// Share functions
function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Mike Vrabel promises to find \'rats\' leaking Patriots injury info');
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Link copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = window.location.href;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Link copied to clipboard!');
    });
}
