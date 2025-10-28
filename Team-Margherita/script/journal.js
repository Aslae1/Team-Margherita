

    let currentPage = 1;
    const pagesContainer = document.getElementById('pagesContainer');
    const fontSelector = document.getElementById('fontSelector');
    const colorPicker = document.getElementById('colorPicker');
    const imageInput = document.getElementById('imageInput');

    function applyStyle() {
      const page = document.getElementById(`text${currentPage}`);
      page.style.fontFamily = fontSelector.value;
      page.style.color = colorPicker.value;
    }

    fontSelector.addEventListener('change', applyStyle);
    colorPicker.addEventListener('input', applyStyle);

    imageInput.addEventListener('change', () => {
      const file = imageInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          const imgContainer = document.getElementById(`imgPreview${currentPage}`);
          imgContainer.innerHTML = `<img src="${e.target.result}" alt="Uploaded Image" />`;
        };
        reader.readAsDataURL(file);
      }
    });

    function createPage(pageNum) {
      const page = document.createElement('div');
      page.className = 'page';
      page.id = `page${pageNum}`;
      page.innerHTML = `
        <h2>My Diary - Page <span class="pageNum">${pageNum}</span></h2>
        <div class="content" contenteditable="true" id="text${pageNum}" style="font-family: ${fontSelector.value}; color: ${colorPicker.value};"></div>
        <div class="image-preview" id="imgPreview${pageNum}"></div>
      `;
      return page;
    }

    function nextPage() {
      currentPage++;
      if (!document.getElementById(`page${currentPage}`)) {
        const newPage = createPage(currentPage);
        pagesContainer.appendChild(newPage);
      }
      showPage(currentPage);
    }

    function prevPage() {
      if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
      }
    }

    function showPage(num) {
      const allPages = document.querySelectorAll('.page');
      allPages.forEach((pg, i) => {
        pg.style.zIndex = i === num - 1 ? '1' : '0';
        pg.style.transform = i < num - 1 ? 'rotateY(-180deg)' : 'rotateY(0)';
      });
      applyStyle();
    }

    function showDate() {
      const date = new Date();
      const dateDisplay = document.getElementById('dateDisplay');
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      dateDisplay.textContent = date.toLocaleDateString(undefined, options);
    }

    showDate();
  