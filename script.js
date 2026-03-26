document.addEventListener('DOMContentLoaded', () => {
    const hasVisited = sessionStorage.getItem('portfolioVisited');

    // 1. Primary Hero Typewriter effect
    const target1 = document.getElementById('typewriter-line1');
    const target2 = document.getElementById('typewriter-line2');
    const cursor1 = document.getElementById('cursor-1');
    const cursor2 = document.getElementById('cursor-2');
    
    const text1 = target1.getAttribute('data-text');
    const text2 = target2.getAttribute('data-text');
    
    if (hasVisited) {
        target1.textContent = text1;
        target2.textContent = text2;
        cursor1.style.display = 'none';
        cursor2.style.display = 'inline-block';
    } else {
        target1.textContent = "";
        target2.textContent = "";
        cursor1.style.display = 'inline-block';
        cursor2.style.display = 'none';

        // Use Intl.Segmenter for robust multi-language (Telugu/emojis) typing support
        const segmenter = typeof Intl.Segmenter !== 'undefined' ? new Intl.Segmenter() : null;
        const chars1 = segmenter ? Array.from(segmenter.segment(text1)).map(x => x.segment) : Array.from(text1);
        const chars2 = segmenter ? Array.from(segmenter.segment(text2)).map(x => x.segment) : Array.from(text2);
        
        let idx1 = 0;
        let idx2 = 0;

        function typeLine1() {
            if (idx1 < chars1.length) {
                target1.textContent += chars1[idx1];
                idx1++;
                setTimeout(typeLine1, Math.random() * 80 + 40);
            } else {
                cursor1.style.display = 'none';
                cursor2.style.display = 'inline-block';
                setTimeout(typeLine2, 500); // pause before starting second line
            }
        }

        function typeLine2() {
            if (idx2 < chars2.length) {
                target2.textContent += chars2[idx2];
                idx2++;
                setTimeout(typeLine2, Math.random() * 80 + 40);
            }
        }
        setTimeout(typeLine1, 800);
    }

    // 2. Subtle glitch effect
    setTimeout(() => {
        const glitched = document.querySelectorAll('.glitch');
        const randomGlitch = glitched[Math.floor(Math.random() * glitched.length)];
        if(randomGlitch && Math.random() > 0.5) {
            randomGlitch.style.textShadow = '4px 0px 0px rgba(255, 0, 0, 0.8), -4px 0px 0px rgba(0, 0, 255, 0.8)';
            setTimeout(() => {
                randomGlitch.style.textShadow = '0 0 10px rgba(57, 255, 20, 0.6)';
            }, 100);
        }
    }, 4000);

    // 3. Scroll-triggered typing effect for all other elements
    if (hasVisited) {
        // If already visited this session, just display the text immediately
        document.querySelectorAll('.type-on-scroll').forEach(el => {
            el.textContent = el.getAttribute('data-text');
            el.dataset.typed = "true";
            
            const cursor = document.createElement('span');
            cursor.className = 'cursor-inline';
            el.appendChild(cursor);
        });
    } else {
        const scrollObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const typeWriterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Find all type-on-scroll elements within this section
                    const typeElements = entry.target.classList.contains('type-on-scroll') 
                        ? [entry.target] 
                        : entry.target.querySelectorAll('.type-on-scroll');
                    
                    typeElements.forEach(el => {
                        if(!el.dataset.typed) {
                            el.dataset.typed = "true";
                            const text = el.getAttribute('data-text');
                            el.textContent = ""; // Clear text
                            
                            // Add a dynamic blinking CSS block cursor
                            const cursor = document.createElement('span');
                            cursor.className = 'cursor-inline';
                            el.appendChild(cursor);

                            let i = 0;
                            function typeLine() {
                                if (i < text.length) {
                                    // Insert character before cursor
                                    const charNode = document.createTextNode(text.charAt(i));
                                    el.insertBefore(charNode, cursor);
                                    i++;
                                    setTimeout(typeLine, Math.random() * 20 + 10); // very fast typing for paragraphs
                                }
                                // Cursor remains blinking indefinitely after typing finishes
                            }
                            
                            // Slight delay based on position to create a cascade effect
                            setTimeout(typeLine, Math.random() * 500);
                        }
                    });
                    observer.unobserve(entry.target); // Unobserve to only type once
                }
            });
        }, scrollObserverOptions);

        // Observe all sections and individual elements
        document.querySelectorAll('.scroll-section, .type-on-scroll').forEach(el => {
            typeWriterObserver.observe(el);
        });
        
        sessionStorage.setItem('portfolioVisited', 'true');
    }

    // 4. Form input mirror for fake block cursor
    document.querySelectorAll('.block-caret-input').forEach(input => {
        const mirror = input.nextElementSibling;
        
        function updateMirror() {
            const val = input.value;
            const start = input.selectionStart || 0;
            const end = input.selectionEnd || 0;
            
            const before = val.substring(0, start);
            let selected = val.substring(start, end);
            let after = val.substring(end);

            if (start === end) {
                selected = val.substring(start, start + 1);
                after = val.substring(start + 1);
            }

            if (!selected) {
                selected = '\u00A0';
            } else if (selected === '\n') {
                selected = '\u00A0\n';
            } else if (selected === '\r\n') {
                selected = '\u00A0\r\n';
            }

            mirror.textContent = '';
            mirror.appendChild(document.createTextNode(before));
            
            const caret = document.createElement('span');
            caret.className = 'actual-caret';
            caret.textContent = selected;
            mirror.appendChild(caret);
            
            mirror.appendChild(document.createTextNode(after));
        }

        // Update on typing, clicking, and keyboard navigation
        input.addEventListener('input', updateMirror);
        input.addEventListener('keyup', updateMirror);
        input.addEventListener('keydown', updateMirror);
        input.addEventListener('click', updateMirror);
        input.addEventListener('focus', updateMirror);
        
        // Ensure initial state is correct
        updateMirror();

        if(input.tagName === 'INPUT') {
            input.addEventListener('scroll', function() { mirror.scrollLeft = this.scrollLeft; });
        } else if (input.tagName === 'TEXTAREA') {
            input.addEventListener('scroll', function() { mirror.scrollTop = this.scrollTop; });
            // Handle resizing of textarea
            new ResizeObserver(() => {
                mirror.style.width = input.offsetWidth + 'px';
                mirror.style.height = input.offsetHeight + 'px';
            }).observe(input);
        }
    });

    // Form mirror logic stops here. contactForm standard HTML submission takes over organically.
});
