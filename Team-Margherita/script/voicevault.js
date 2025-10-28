

    function createBubbles() {
      const colors = ['rgba(255,255,255,0.3)', 'rgba(200,230,255,0.4)', 'rgba(255,240,245,0.3)'];
      for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // Random properties
        const size = Math.random() * 30 + 10;
        const posX = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${posX}vw`;
        bubble.style.animationDelay = `${delay}s`;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.background = color;
        
        document.body.appendChild(bubble);
      }
    }

    // Voice Vault functionality
    let mediaRecorder;
    let audioChunks = [];
    const voiceList = document.getElementById("voiceList");
    const recordBtn = document.getElementById("recordBtn");
    const stopBtn = document.getElementById("stopBtn");
    const voiceTitleInput = document.getElementById("voiceTitle");
    const recordingIndicator = document.getElementById("recordingIndicator");
    let recordings = JSON.parse(localStorage.getItem('voiceRecordings')) || [];

    // Initialize the app
    window.addEventListener('DOMContentLoaded', () => {
      createBubbles();
      renderRecordings();
      
      // Check if there are recordings to hide empty state
      if (recordings.length > 0) {
        voiceList.querySelector('.empty-state').style.display = 'none';
      }
    });

    // Render saved recordings
    function renderRecordings() {
      if (recordings.length === 0) return;
      
      voiceList.querySelector('.empty-state').style.display = 'none';
      
      recordings.forEach(recording => {
        const entryDiv = createRecordingElement(recording);
        voiceList.prepend(entryDiv);
      });
    }

    // Create recording element
    function createRecordingElement(recording) {
      const entryDiv = document.createElement("div");
      entryDiv.className = "voice-entry";
      entryDiv.dataset.id = recording.id;

      const titleEl = document.createElement("h3");
      titleEl.textContent = recording.title;
      
      const dateEl = document.createElement("small");
      dateEl.textContent = `Recorded on: ${new Date(recording.timestamp).toLocaleString()}`;

      const audioEl = document.createElement("audio");
      audioEl.controls = true;
      audioEl.src = recording.audioUrl;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑️ Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => deleteRecording(recording.id, entryDiv);

      entryDiv.appendChild(titleEl);
      entryDiv.appendChild(dateEl);
      entryDiv.appendChild(audioEl);
      entryDiv.appendChild(deleteBtn);

      return entryDiv;
    }

    // Delete recording
    function deleteRecording(id, element) {
      recordings = recordings.filter(rec => rec.id !== id);
      localStorage.setItem('voiceRecordings', JSON.stringify(recordings));
      element.remove();
      
      if (recordings.length === 0) {
        voiceList.querySelector('.empty-state').style.display = 'block';
      }
    }

    // Save recording
    function saveRecording(title, audioUrl) {
      const newRecording = {
        id: Date.now().toString(),
        title: title,
        audioUrl: audioUrl,
        timestamp: Date.now()
      };
      
      recordings.push(newRecording);
      localStorage.setItem('voiceRecordings', JSON.stringify(recordings));
      
      const entryDiv = createRecordingElement(newRecording);
      voiceList.querySelector('.empty-state').style.display = 'none';
      voiceList.prepend(entryDiv);
    }

    // Start recording
    recordBtn.addEventListener("click", async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.ondataavailable = event => {
          audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
          const title = voiceTitleInput.value.trim() || `Voice Note ${recordings.length + 1}`;
          const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
          const audioUrl = URL.createObjectURL(audioBlob);
          
          saveRecording(title, audioUrl);
          
          voiceTitleInput.value = "";
          recordingIndicator.style.display = 'none';
        };

        mediaRecorder.start(100); // Collect data every 100ms
        recordBtn.disabled = true;
        stopBtn.disabled = false;
        recordingIndicator.style.display = 'flex';
        
        // Auto-stop after 5 minutes (safety measure)
        setTimeout(() => {
          if (mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
            stream.getTracks().forEach(track => track.stop());
          }
        }, 300000);
      } catch (error) {
        alert("Could not access microphone. Please check permissions.");
        console.error("Recording error:", error);
        recordBtn.disabled = false;
        stopBtn.disabled = true;
        recordingIndicator.style.display = 'none';
      }
    });

    // Stop recording
    stopBtn.addEventListener("click", () => {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        recordBtn.disabled = false;
        stopBtn.disabled = true;
        
        // Stop all tracks in the stream
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
      }
    });
  