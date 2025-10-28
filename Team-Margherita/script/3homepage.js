
    function createRipple(event) {
      const box = event.currentTarget;
      const circle = document.createElement("span");
      const diameter = Math.max(box.clientWidth, box.clientHeight);
      const radius = diameter / 2;
      
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${event.clientX - box.getBoundingClientRect().left - radius}px`;
      circle.style.top = `${event.clientY - box.getBoundingClientRect().top - radius}px`;
      circle.classList.add("ripple");
      
      const ripple = box.getElementsByClassName("ripple")[0];
      if (ripple) {
        ripple.remove();
      }
      
      box.appendChild(circle);
      
      // Navigate to a new page after click (simulated)
      setTimeout(() => {
        console.log(`Navigating to ${box.textContent.trim()} section`);
      }, 300);
    }
  