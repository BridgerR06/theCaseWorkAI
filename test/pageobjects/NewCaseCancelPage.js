// Cancel, leaving the window, and Apply Template with no templates (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S, COMMON as C } from './Selectors.js';
import { dialogShown } from './Helpers.js';

class NewCaseCancelPage extends NewCasePage {
    get noTemplates() { return $(S.noTemplates); }
    get templateOptions() { return $$(S.templateOptions); }
    get discardPrompt() { return $(C.discardPrompt); }
    get discardConfirm() { return $(C.discardConfirm); }
    get noteText() { return $(S.noteText); }
    get noteCount() { return $(S.noteCount); }
    get addNote() { return $(S.addNote); }
    get estimatedHours() { return $(S.estimatedHours); }

    /** Accepts the "discard changes?" prompt if one shows. Returns true if it showed. */
    async acceptDiscardIfShown() {
        try {
            await this.discardPrompt.waitForDisplayed({ timeout: 2000 });
        } catch {
            return false;
        }
        await this.discardConfirm.click();
        return true;
    }

    /** True if the browser's own leave-page warning showed (watchDialogs() accepts it). */
    async leaveWarningShown() {
        return dialogShown('beforeunload');
    }

    /** Fills every Case Info field and adds a note. */
    async fillEverything(name) {
        await this.caseName.setValue(name);
        await this.pickToday();
        await this.pickFirst(this.type);
        await this.pickFirst(this.status);
        await this.pickFirst(this.retainedBy);
        await this.estimatedHours.setValue('3');
        await this.description.setValue('Auto description');
        await this.overview.setValue('Auto overview');
        await this.noteText.setValue('Auto note');
        await this.addNote.click();
    }
}

export default new NewCaseCancelPage();
