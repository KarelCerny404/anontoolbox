export async function loadSharedHead() {
    const resp = await fetch('../partials/head.html');
    const html = await resp.text();
    document.getElementById('sharedHead').innerHTML = html;
};