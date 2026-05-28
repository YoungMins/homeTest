document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================
     Section 1: Interactive Dashboard Card
     ========================================== */
  const s1Items = document.querySelectorAll('#list-s1 .reveal-item');
  const retentionVal = document.querySelector('#metric-retention .metric-value');
  const retentionFill = document.querySelector('#metric-retention .progress-fill');
  const engagementVal = document.querySelector('#metric-engagement .metric-value');
  const engagementFill = document.querySelector('#metric-engagement .progress-fill');
  const focusVal = document.querySelector('#metric-focus .metric-value');
  const focusFill = document.querySelector('#metric-focus .progress-fill');
  const chartBars = document.querySelectorAll('#bar-chart .chart-bar');
  
  // Data configurations for different dashboard states
  const s1Data = {
    objective: {
      retention: '94.2%',
      retentionPct: 94.2,
      engagement: '+12.4%',
      engagementPct: 65,
      focus: '8.8',
      focusPct: 88,
      bars: [73.19, 118.94, 54.89, 155.55, 91.50, 137.25, 36.59, 109.80, 82.34]
    },
    insights: {
      retention: '97.8%',
      retentionPct: 97.8,
      engagement: '+18.6%',
      engagementPct: 82,
      focus: '9.4',
      focusPct: 94,
      bars: [120, 85, 140, 60, 110, 75, 130, 95, 150]
    },
    validate: {
      retention: '99.1%',
      retentionPct: 99.1,
      engagement: '+24.2%',
      engagementPct: 98,
      focus: '9.9',
      focusPct: 99,
      bars: [50, 100, 70, 120, 85, 160, 110, 145, 130]
    }
  };

  s1Items.forEach(item => {
    item.addEventListener('click', () => {
      // Deactivate all items
      s1Items.forEach(el => el.classList.remove('active'));
      // Activate selected item
      item.classList.add('active');
      
      // Get target key
      const key = item.getAttribute('data-target');
      const data = s1Data[key];
      
      if (data) {
        // Animate text content values
        animateTextValue(retentionVal, data.retention);
        animateTextValue(engagementVal, data.engagement);
        animateTextValue(focusVal, data.focus);
        
        // Update progress bar widths
        retentionFill.style.width = `${data.retentionPct}%`;
        engagementFill.style.width = `${data.engagementPct}%`;
        focusFill.style.width = `${data.focusPct}%`;
        
        // Update bar chart heights
        chartBars.forEach((bar, index) => {
          if (data.bars[index] !== undefined) {
            bar.style.height = `${data.bars[index]}px`;
          }
        });
      }
    });
  });

  // Helper to change text with a quick fade animation
  function animateTextValue(element, newValue) {
    element.style.opacity = 0;
    element.style.transform = 'translateY(-4px)';
    setTimeout(() => {
      element.textContent = newValue;
      element.style.opacity = 1;
      element.style.transform = 'translateY(0)';
    }, 150);
  }

  /* ==========================================
     Section 2: Interactive Code Editor
     ========================================== */
  const s2Items = document.querySelectorAll('#list-s2 .reveal-item');
  const codeSnippets = document.querySelectorAll('#code-card .code-snippet');
  const codeFileName = document.querySelector('#code-file-name');

  const fileNames = {
    'code-fn1': 'INSIGHT_GENERATOR.JS',
    'code-fn2': 'PATTERN_EXTRACTOR.JS',
    'code-fn3': 'VALIDATOR_ENGINE.JS'
  };

  s2Items.forEach((item, index) => {
    item.addEventListener('click', () => {
      // Deactivate all list items in section 2
      s2Items.forEach(el => el.classList.remove('active'));
      item.classList.add('active');

      const target = item.getAttribute('data-target');

      // Update filename with quick fade transition
      if (fileNames[target]) {
        codeFileName.style.opacity = 0;
        setTimeout(() => {
          codeFileName.textContent = fileNames[target];
          codeFileName.style.opacity = 1;
        }, 150);
      }

      // Deactivate current snippet and activate new one
      codeSnippets.forEach(snippet => {
        snippet.classList.remove('active');
      });

      // Activate corresponding snippet index
      const activeSnippet = codeSnippets[index];
      if (activeSnippet) {
        activeSnippet.classList.add('active');
      }
    });
  });

  /* ==========================================
     Premium Interaction: 3D Tilt Effect on Cards
     ========================================== */
  const cards = document.querySelectorAll('.floating-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate within element
      const y = e.clientY - rect.top;  // y coordinate within element
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate rotation based on cursor offset from center (-10 to 10 degrees)
      const rotateX = ((y / height) - 0.5) * -12;
      const rotateY = ((x / width) - 0.5) * 12;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.01)`;
    });

    card.addEventListener('mouseleave', () => {
      // Smoothly reset tilt
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)`;
    });
  });
});
