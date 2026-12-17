const button = document.querySelector('#subscribe button');
const feed = document.getElementById('feed-url');
const statusText = document.querySelector('#subscribe [role="status"]');

if (navigator.clipboard?.writeText) {
    button.hidden = false;
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(feed.href);
            statusText.textContent = 'Feed link copied.';
        } catch {
            statusText.textContent = 'Select and copy the link above to add it to your reader.';
        }
    });
}
