(() => {
    const script = document.createElement('script');
    script.src = new URL('assets/grade-calculators.js', document.currentScript.src).href;
    script.async = false;
    document.head.appendChild(script);
})();
