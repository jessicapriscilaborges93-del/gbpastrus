import React, { useEffect } from 'react';
import { useContent } from '../contexts/ContentContext';

const ScriptInjector: React.FC = () => {
  const { content } = useContent();

  useEffect(() => {
    // Inject Head Scripts
    if (content.scripts.head) {
      const scriptId = 'astrus-custom-head';
      const existingScript = document.getElementById(scriptId);
      
      // Basic cleanup and re-injection strategy
      if (existingScript) existingScript.remove();

      // Create a range to create a document fragment from string
      const range = document.createRange();
      range.selectNode(document.head);
      const documentFragment = range.createContextualFragment(content.scripts.head);
      
      // Tag inserted elements to clean them up later if needed
      Array.from(documentFragment.children).forEach(child => {
        child.setAttribute('data-astrus-script', 'head');
      });

      document.head.appendChild(documentFragment);
    }

    // Inject Body Scripts (usually noscript or end of body)
    if (content.scripts.body) {
       // Similar strategy could be applied for body, often appended to end or start
       // For safety in React, we usually avoid messing with body too much, but for tracking pixels:
       const div = document.createElement('div');
       div.id = 'astrus-custom-body';
       div.style.display = 'none';
       div.innerHTML = content.scripts.body;
       document.body.appendChild(div);

       return () => {
         const existingBody = document.getElementById('astrus-custom-body');
         if(existingBody) existingBody.remove();
       }
    }

  }, [content.scripts.head, content.scripts.body]);

  return null;
};

export default ScriptInjector;