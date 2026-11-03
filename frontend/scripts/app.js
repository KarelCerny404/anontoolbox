(async () => {
    const resp = await fetch('../partials/head.html');
    const html = await resp.text();
    document.getElementById('shared-head').innerHTML = html;
})();