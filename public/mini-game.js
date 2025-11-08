// === Mini-game JS ===
const grid = document.getElementById('minigame-grid');
const skipButton = document.getElementById('skip-button');
const maxTiles = 16; // maximum number of tiles in 4x4 grid

// Shuffle helper
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Handle refresh click
document.querySelector('.refresh').addEventListener('click', () => {
  location.reload();
});

// Remove duplicates from array
function removeDuplicates(array) {
  return [...new Set(array)];
}

// Fetch images
fetch('/images-list')
  .then(res => res.json())
  .then(allImages => {
    if (!allImages || allImages.length === 0) {
      console.error('No images found in /images folder!');
      grid.innerHTML = '<p>No images found. Please add .jpg/.jpeg images to the images/ folder.</p>';
      return;
    }

    // Remove any duplicate images first
    const uniqueImages = removeDuplicates(allImages);
    
    if (uniqueImages.length < 4) {
      grid.innerHTML = '<p>Please add at least 4 different images to the images/ folder.</p>';
      return;
    }

    // Use all unique images up to maxTiles
    shuffleArray(uniqueImages);
    const totalTiles = Math.min(uniqueImages.length, maxTiles);
    const selectedImages = uniqueImages.slice(0, totalTiles);

    // Build tile objects and mark correct tiles automatically
    const images = selectedImages.map(url => {
      const filename = url.split('/').pop().toLowerCase(); // get filename
      return {
        url,
        isCorrect: filename.includes('shampoo') // mark as correct if filename contains "shampoo"
      };
    });

    shuffleArray(images);

    // Render tiles
    images.forEach((img, index) => {
      const tile = document.createElement('div');
      tile.classList.add('minigame-tile');
      tile.style.backgroundImage = `url(${img.url})`;
      tile.dataset.index = index;
      tile.addEventListener('click', () => {
        tile.classList.toggle('selected');
        verifySelection();
      });
      grid.appendChild(tile);
    });

    // Skip button logic
    skipButton.addEventListener('click', () => {
      const totalCorrect = images.filter(img => img.isCorrect).length;
      if (totalCorrect === 0) {
        alert('Correct! There were no shampoo bottles.');
        location.reload();
      } else {
        alert('Incorrect. There are shampoo bottles to select.');
      }
    });

    // Auto-verify when tiles are clicked
    const verifySelection = () => {
      const selectedTiles = document.querySelectorAll('.minigame-tile.selected');
      let correctCount = 0;
      
      selectedTiles.forEach(tile => {
        const idx = tile.dataset.index;
        if (images[idx].isCorrect) correctCount++;
      });

      const totalCorrect = images.filter(img => img.isCorrect).length;
      
      if (correctCount === totalCorrect && selectedTiles.length === totalCorrect) {
        setTimeout(() => {
          alert('Correct! Well done!');
          location.reload();
        }, 300);
      }
    };
  })
  .catch(err => {
    console.error('Fetch error:', err);
    grid.innerHTML = '<p>Failed to load images. Check the server.</p>';
  });

