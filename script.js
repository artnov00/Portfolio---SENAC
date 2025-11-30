const sectionOrder = ['home', 'about', 'experience', 'projects', 'contact'];
        let currentIndex = 0;

        const list = document.querySelectorAll('.list');
        const indicator = document.querySelector('.indicator');
        const nav = document.getElementById('myNav');
        const ul = document.querySelector('ul');
        
        let selectedItem = document.querySelector('.list.active');

        function moveIndicatorTo(target) {
            list.forEach((item) => item.classList.remove('active'));
            target.classList.add('active');
            const itemWidth = target.offsetWidth;
            const index = Array.from(list).indexOf(target);
            indicator.style.transform = `translateX(${index * itemWidth}px)`;
        }

        function switchSection(targetId) {
            const newIndex = sectionOrder.indexOf(targetId);
            if (newIndex === currentIndex) return;

            const currentSection = document.getElementById(sectionOrder[currentIndex]);
            const nextSection = document.getElementById(targetId);
            const isGoingForward = newIndex > currentIndex;

            if (isGoingForward) {
                currentSection.classList.add('exit-left');
                currentSection.classList.remove('exit-right', 'active');
            } else {
                currentSection.classList.add('exit-right');
                currentSection.classList.remove('exit-left', 'active');
            }

            nextSection.style.transition = 'none';
            nextSection.classList.remove('exit-left', 'exit-right', 'active');
            
            if (isGoingForward) {
                nextSection.style.transform = 'translateX(100vw)';
            } else {
                nextSection.style.transform = 'translateX(-100vw)';
            }

            void nextSection.offsetWidth; 

            nextSection.style.transition = ''; 
            nextSection.style.transform = ''; 
            nextSection.classList.add('active');

            if (targetId === 'home') {
                nav.classList.remove('pos-top');
            } else {
                nav.classList.add('pos-top');
            }

            currentIndex = newIndex;
        }

        list.forEach((item) => {
            item.addEventListener('mouseover', function() {
                moveIndicatorTo(this);
            });

            item.addEventListener('click', function(e) {
                e.preventDefault(); 
                selectedItem = this;
                moveIndicatorTo(this);
                const targetId = this.getAttribute('data-target');
                switchSection(targetId);
            });
        });

        ul.addEventListener('mouseleave', function() {
            if(selectedItem) {
                moveIndicatorTo(selectedItem);
            }
        });

        window.addEventListener('resize', () => {
            if(selectedItem) moveIndicatorTo(selectedItem);
        });