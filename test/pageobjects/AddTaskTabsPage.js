// Discussion and Documents tabs (Add Task pop up).

import { AddTaskPage } from './AddTaskPage.js';
import { ADD_TASK as S } from './Selectors.js';

class AddTaskTabsPage extends AddTaskPage {
    get commentInput() { return $(S.commentInput); }
    get commentPost() { return $(S.commentPost); }
    get comments() { return $$(S.comments); }
    commentText(text) { return $(S.commentText(text)); }
    get documentsArea() { return $(S.documentsArea); }

    async isSelectedTab(tab) {
        return (await tab.getAttribute('aria-selected')) === 'true';
    }

    /** Types a comment and posts it with the post button (or Enter if there's no button). */
    async postComment(text) {
        await this.commentInput.click();
        if (text) await this.commentInput.setValue(text);
        if (await this.commentPost.isExisting()) await this.commentPost.click();
        else await browser.keys('Enter');
    }
}

export default new AddTaskTabsPage();
