// Small helpers shared by every New Case and Add Task test.

/** A string of `n` copies of `ch`, e.g. repeat(200) for a 200-character test. */
export const repeat = (n, ch = 'a') => ch.repeat(n);

/** A name like "AUTO hourly 20261219-1608" so test records are easy to find and delete. */
export const stamp = (prefix) => {
    const d = new Date();
    const pad = (x) => String(x).padStart(2, '0');
    return `AUTO ${prefix} ${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
};

/** Reads a counter like "200/200" or "0 / 2000" and returns { used, max }. */
export const readCounter = async (el) => {
    const text = (await el.getText()).replace(/\s/g, '');
    const [used, max] = text.split('/').map(Number);
    return { used, max };
};

/** The text of a dropdown option, without the initials that show before a client's name. */
export const optionText = (option) =>
    browser.execute((el) => (el.querySelector('.fui-Persona__primaryText') || el).innerText.trim(), option);

/** Clears a field reliably (clearValue sometimes leaves React inputs untouched). */
export const clearField = async (el) => {
    await el.click();
    const mod = process.platform === 'darwin' ? 'Meta' : 'Control';
    await browser.keys([mod, 'a']);
    await browser.keys('Backspace');
};

// Browser pop-ups (alert, confirm, leave-page warnings).
// WebdriverIO dismisses them on its own unless something listens for them, so
// watchDialogs() (called by login()) records each one and accepts it.
const dialogs = [];

export const watchDialogs = () => {
    browser.on('dialog', async (dialog) => {
        dialogs.push({ type: dialog.type(), message: dialog.message() });
        await dialog.accept();
    });
};

/** Forgets the pop-ups seen so far. */
export const clearDialogs = () => { dialogs.length = 0; };

/** The pop-ups seen since the last clearDialogs(), e.g. [{ type: 'alert', message: '1' }]. */
export const dialogsSeen = () => [...dialogs];

/** Waits up to `timeout` ms for a pop-up of this type. Returns true if one showed, and forgets it. */
export const dialogShown = async (type, timeout = 2000) => {
    const seen = () => dialogs.findIndex((d) => d.type === type);
    try {
        await browser.waitUntil(() => seen() >= 0, { timeout, interval: 100 });
    } catch {
        return false;
    }
    dialogs.splice(seen(), 1);
    return true;
};

/** Runs `fn` with the network offline and always turns it back on, even if `fn` fails. */
export const whileOffline = async (fn) => {
    // Not browser.throttleNetwork(): its 'online' doesn't undo an earlier 'offline'.
    const [page] = await (await browser.getPuppeteer()).pages();
    await page.setOfflineMode(true);
    try {
        await fn();
    } finally {
        await page.setOfflineMode(false);
    }
};

/** True if the element is greyed out (disabled attribute or aria-disabled). */
export const isGreyedOut = async (el) =>
    !(await el.isEnabled()) || (await el.getAttribute('aria-disabled')) === 'true';
