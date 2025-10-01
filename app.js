// Presentation Navigation Controller
class PresentationController {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 7;
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlideDisplay = document.getElementById('currentSlide');
        this.totalSlidesDisplay = document.getElementById('totalSlides');
        
        this.init();
    }
    
    init() {
        // Set initial state
        this.updateDisplay();
        this.updateButtonStates();
        
        // Add event listeners
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Add keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeypress(e));
        
        // Add consultation button handler
        this.setupConsultationButton();
        
        // Set total slides display
        this.totalSlidesDisplay.textContent = this.totalSlides;
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateDisplay();
            this.updateButtonStates();
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateDisplay();
            this.updateButtonStates();
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateDisplay();
            this.updateButtonStates();
        }
    }
    
    updateDisplay() {
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Show current slide
        const currentSlideElement = document.querySelector(`[data-slide="${this.currentSlide}"]`);
        if (currentSlideElement) {
            currentSlideElement.classList.add('active');
        }
        
        // Update slide counter
        this.currentSlideDisplay.textContent = this.currentSlide;
        
        // Scroll to top of slide
        window.scrollTo(0, 0);
    }
    
    updateButtonStates() {
        // Update previous button
        if (this.currentSlide === 1) {
            this.prevBtn.disabled = true;
        } else {
            this.prevBtn.disabled = false;
        }
        
        // Update next button
        if (this.currentSlide === this.totalSlides) {
            this.nextBtn.disabled = true;
        } else {
            this.nextBtn.disabled = false;
        }
    }
    
    handleKeypress(event) {
        switch(event.key) {
            case 'ArrowRight':
            case ' ':
                event.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                this.previousSlide();
                break;
            case 'Home':
                event.preventDefault();
                this.goToSlide(1);
                break;
            case 'End':
                event.preventDefault();
                this.goToSlide(this.totalSlides);
                break;
            case 'Escape':
                event.preventDefault();
                this.goToSlide(1);
                break;
        }
    }
    
    setupConsultationButton() {
        const consultationBtn = document.querySelector('.next-steps .btn');
        if (consultationBtn) {
            consultationBtn.addEventListener('click', () => {
                // In a real implementation, this would open a calendar booking system
                // For demo purposes, we'll show an alert
                this.showConsultationModal();
            });
        }
    }
    
    showConsultationModal() {
        // Create a simple modal for demonstration
        const modal = document.createElement('div');
        modal.className = 'consultation-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <h3>Ready to Get Started?</h3>
                    <p>Great! Here's how we can help you implement this customer journey automation:</p>
                    <ul>
                        <li><i class="fas fa-check"></i> Free consultation to assess your needs</li>
                        <li><i class="fas fa-check"></i> Custom automation setup</li>
                        <li><i class="fas fa-check"></i> Training and ongoing support</li>
                    </ul>
                    <div class="modal-actions">
                        <button class="btn btn--primary" onclick="window.open('mailto:contact@example.com?subject=Customer Journey Automation Consultation', '_blank')">
                            <i class="fas fa-envelope"></i>
                            Contact Us Now
                        </button>
                        <button class="btn btn--secondary" onclick="this.closest('.consultation-modal').remove()">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal styles
        const modalStyles = `
            .consultation-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: var(--space-20);
            }
            
            .modal-content {
                background: var(--color-surface);
                border-radius: var(--radius-lg);
                padding: var(--space-32);
                max-width: 500px;
                width: 100%;
                box-shadow: var(--shadow-lg);
                border: 1px solid var(--color-card-border);
                position: relative;
            }
            
            .modal-content h3 {
                color: var(--color-text);
                margin-bottom: var(--space-16);
                text-align: center;
            }
            
            .modal-content p {
                color: var(--color-text-secondary);
                margin-bottom: var(--space-16);
                text-align: center;
            }
            
            .modal-content ul {
                list-style: none;
                padding: 0;
                margin: 0 0 var(--space-24) 0;
            }
            
            .modal-content li {
                display: flex;
                align-items: center;
                gap: var(--space-12);
                padding: var(--space-8) 0;
                color: var(--color-text);
            }
            
            .modal-content li i {
                color: var(--color-success);
            }
            
            .modal-actions {
                display: flex;
                gap: var(--space-12);
                justify-content: center;
                flex-wrap: wrap;
            }
            
            @media (max-width: 768px) {
                .modal-content {
                    padding: var(--space-20);
                    margin: var(--space-16);
                }
                
                .modal-actions {
                    flex-direction: column;
                }
            }
        `;
        
        // Add styles to document if not already present
        if (!document.querySelector('#modal-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'modal-styles';
            styleSheet.textContent = modalStyles;
            document.head.appendChild(styleSheet);
        }
        
        // Add modal to document
        document.body.appendChild(modal);
        
        // Close modal when clicking overlay
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                modal.remove();
            }
        });
        
        // Close modal with escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }
}

// Progress Tracking for Analytics (optional)
class PresentationAnalytics {
    constructor() {
        this.slideViews = {};
        this.startTime = Date.now();
        this.slideStartTime = Date.now();
    }
    
    trackSlideView(slideNumber) {
        const now = Date.now();
        const timeOnPreviousSlide = now - this.slideStartTime;
        
        if (!this.slideViews[slideNumber]) {
            this.slideViews[slideNumber] = {
                views: 0,
                totalTime: 0
            };
        }
        
        this.slideViews[slideNumber].views++;
        
        if (slideNumber > 1) {
            const prevSlide = slideNumber - 1;
            if (this.slideViews[prevSlide]) {
                this.slideViews[prevSlide].totalTime += timeOnPreviousSlide;
            }
        }
        
        this.slideStartTime = now;
    }
    
    getEngagementData() {
        const totalTime = Date.now() - this.startTime;
        return {
            totalPresentationTime: totalTime,
            slideViews: this.slideViews,
            completionRate: Math.max(...Object.keys(this.slideViews).map(Number)) / 7
        };
    }
}

// Accessibility Enhancements
class AccessibilityController {
    constructor() {
        this.init();
    }
    
    init() {
        // Add ARIA labels
        this.addAriaLabels();
        
        // Add focus management
        this.setupFocusManagement();
        
        // Add screen reader announcements
        this.setupScreenReaderAnnouncements();
    }
    
    addAriaLabels() {
        const slides = document.querySelectorAll('.slide');
        slides.forEach((slide, index) => {
            slide.setAttribute('role', 'tabpanel');
            slide.setAttribute('aria-labelledby', `slide-${index + 1}-heading`);
            
            const heading = slide.querySelector('h1, h2');
            if (heading) {
                heading.id = `slide-${index + 1}-heading`;
            }
        });
        
        // Add navigation labels
        document.getElementById('prevBtn').setAttribute('aria-label', 'Go to previous slide');
        document.getElementById('nextBtn').setAttribute('aria-label', 'Go to next slide');
    }
    
    setupFocusManagement() {
        // Ensure focus moves to slide content when navigating
        document.addEventListener('slideChanged', (e) => {
            const currentSlide = document.querySelector('.slide.active');
            if (currentSlide) {
                const focusTarget = currentSlide.querySelector('h1, h2, [tabindex="0"]');
                if (focusTarget) {
                    focusTarget.focus();
                }
            }
        });
    }
    
    setupScreenReaderAnnouncements() {
        // Create live region for announcements
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'slide-announcements';
        document.body.appendChild(liveRegion);
    }
    
    announceSlideChange(slideNumber, slideTitle) {
        const liveRegion = document.getElementById('slide-announcements');
        if (liveRegion) {
            liveRegion.textContent = `Slide ${slideNumber} of 7: ${slideTitle}`;
        }
    }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new PresentationController();
    const analytics = new PresentationAnalytics();
    const accessibility = new AccessibilityController();
    
    // Track slide changes for analytics
    const originalUpdateDisplay = presentation.updateDisplay;
    presentation.updateDisplay = function() {
        originalUpdateDisplay.call(this);
        analytics.trackSlideView(this.currentSlide);
        
        // Announce slide change for screen readers
        const currentSlide = document.querySelector('.slide.active');
        if (currentSlide) {
            const heading = currentSlide.querySelector('h1, h2');
            const title = heading ? heading.textContent : `Slide ${this.currentSlide}`;
            accessibility.announceSlideChange(this.currentSlide, title);
        }
        
        // Dispatch custom event
        document.dispatchEvent(new CustomEvent('slideChanged', {
            detail: { slideNumber: this.currentSlide }
        }));
    };
    
    // Add presentation end tracking
    window.addEventListener('beforeunload', () => {
        const engagementData = analytics.getEngagementData();
        // In a real implementation, you might send this data to an analytics service
        console.log('Presentation Engagement Data:', engagementData);
    });
    
    // Add smooth scrolling for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add loading animation completion
    document.body.classList.add('loaded');
});

// Export for potential external use
window.PresentationController = PresentationController;