document.querySelectorAll('.grade-textbook-image img').forEach(image => {
            const wrapper = image.closest('.grade-textbook-image');
            const updateImage = loaded => {
                image.dataset.imageReady = String(loaded);
                const images = [...wrapper.querySelectorAll('img')];
                const allImagesReady = images.every(item => item.dataset.imageReady === 'true');
                wrapper.dataset.imageReady = String(allImagesReady);
                wrapper.hidden = !allImagesReady || wrapper.dataset.gradeView !== document.documentElement.dataset.grade;
                wrapper.setAttribute('aria-hidden', String(wrapper.hidden));
            };
            image.addEventListener('load', () => updateImage(true));
            image.addEventListener('error', () => updateImage(false));
            if (image.getAttribute('src') && image.complete) updateImage(image.naturalWidth > 0);
        });
