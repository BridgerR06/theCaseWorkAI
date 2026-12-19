// Creation window default state and layout (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S } from './Selectors.js';

class NewCaseDefaultsPage extends NewCasePage {
    get sections() {
        return {
            caseInfo: $(S.sectionCaseInfo),
            assignedTo: $(S.sectionAssigned),
            affiliated: $(S.sectionAffiliated),
            notes: $(S.sectionNotes),
            events: $(S.sectionEvents),
        };
    }
    get requiredStars() { return $$(S.requiredStars); }
    get noteText() { return $(S.noteText); }
    get noteCount() { return $(S.noteCount); }
    get addNote() { return $(S.addNote); }
    get noEvents() { return $(S.noEvents); }
    get addEvent() { return $(S.addEvent); }
    get billingSwitch() { return $(S.billingSwitch); }
    get estimatedHours() { return $(S.estimatedHours); }
    get contactsCard() { return $(S.contactsCard); }
    get addContact() { return $(S.addContact); }
    get tooltip() { return $(S.tooltip); }
    get caseyButton() { return $(S.caseyButton); }
    get caseyPanel() { return $(S.caseyPanel); }

    get infoIcons() {
        return { Type: $(S.infoIconType), Status: $(S.infoIconStatus), 'Retained By': $(S.infoIconRetainedBy) };
    }

    /** Expected placeholder text for each field. */
    get expectedPlaceholders() {
        return [
            [this.caseName, 'Enter case name'],
            [this.retainedDate, 'Select a date...'],
            [this.description, 'Enter Description / Action / Proceeding'],
            [this.overview, 'Enter an overview of this case'],
            [this.estimatedHours, 'Enter estimated hours'],
            [this.noteText, 'Note text'],
        ];
    }

    /** Text shown inside the Type, Status and Retained By dropdowns before a pick. */
    get expectedDropdownText() {
        return [
            [this.type, 'Select Case Type'],
            [this.status, 'Select Case Status'],
            [this.retainedBy, 'Select Client'],
        ];
    }

    /** Hovers an info icon for 2 seconds and returns the tooltip's text. */
    async hoverInfo(icon) {
        await icon.moveTo();
        await browser.pause(2000);
        await this.tooltip.waitForDisplayed();
        return this.tooltip.getText();
    }

    /** Presses Tab `times` times and returns the data-testid of each focused element. */
    async tabThrough(times) {
        await this.title.click();
        const visited = [];
        for (let i = 0; i < times; i++) {
            await browser.keys('Tab');
            const id = await browser.execute(() => document.activeElement?.getAttribute('data-testid'));
            visited.push(id);
        }
        return visited;
    }
}

export default new NewCaseDefaultsPage();
