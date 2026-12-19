// Assigned To and Affiliated Parties (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S, COMMON as C } from './Selectors.js';

class NewCasePeoplePage extends NewCasePage {
    get assignCase() { return $(S.assignCase); }
    get userPicker() { return $(S.userPicker); }
    get userPickerConfirm() { return $(S.userPickerConfirm); }
    get userPickerClose() { return $(S.userPickerClose); }
    get assignedUsers() { return $$(S.assignedUsers); }

    get addAffiliated() { return $(S.addAffiliated); }
    get partyName() { return $(S.partyName); }
    get partyRole() { return $(S.partyRole); }
    get partySave() { return $(S.partySave); }
    get partyCancel() { return $(S.partyCancel); }
    get partyErrors() { return $$(S.partyErrors); }
    get parties() { return $$(S.parties); }
    get duplicateWarning() { return $(S.duplicateWarning); }

    /** Assigns one user by name. */
    async assignUser(name) {
        await this.assignCase.click();
        await this.userPicker.waitForDisplayed();
        await $(C.option(name)).click();
        await this.userPickerConfirm.click();
        await this.userPicker.waitForDisplayed({ reverse: true });
    }

    async removeUser(name) { await $(S.removeAssigned(name)).click(); }

    async assignedNames() { return this.assignedUsers.map((u) => u.getText()); }

    /** Adds an affiliated party with a name and role. */
    async addParty(name, role) {
        await this.addAffiliated.click();
        await this.partyName.waitForDisplayed();
        await this.partyName.setValue(name);
        await this.pick(this.partyRole, role);
        await this.partySave.click();
    }

    async removeParty(name) { await $(S.removeParty(name)).click(); }

    async partyTexts() { return this.parties.map((p) => p.getText()); }
}

export default new NewCasePeoplePage();
