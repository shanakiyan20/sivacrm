(function() {
  // SivaCRM External Webform Embed Script
  const scripts = document.getElementsByTagName('script');
  const currentScript = scripts[scripts.length - 1];
  
  const formId = currentScript.getAttribute('data-sivacrm-form');
  const host = currentScript.getAttribute('data-sivacrm-host') || window.location.origin;

  if (!formId) {
    console.error('SivaCRM Embed Error: Missing data-sivacrm-form attribute on script tag.');
    return;
  }

  // Target container element or append after script tag
  let container = document.getElementById(`sivacrm-form-container-${formId}`);
  if (!container) {
    container = document.createElement('div');
    container.id = `sivacrm-form-container-${formId}`;
    currentScript.parentNode.insertBefore(container, currentScript.nextSibling);
  }

  // Render iframe for isolated CSS styling
  const iframe = document.createElement('iframe');
  iframe.src = `${host}/public-form.html?formId=${formId}&embed=true`;
  iframe.style.width = '100%';
  iframe.style.border = 'none';
  iframe.style.minHeight = '480px';
  iframe.style.borderRadius = '12px';
  iframe.style.overflow = 'hidden';
  iframe.setAttribute('title', 'SivaCRM Lead Form');

  container.appendChild(iframe);

  // Auto resize listener from iframe
  window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SIVACRM_RESIZE' && event.data.formId === formId) {
      iframe.style.height = (event.data.height + 20) + 'px';
    }
  });
})();
