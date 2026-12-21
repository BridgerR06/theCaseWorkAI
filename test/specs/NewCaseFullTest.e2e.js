// New Case pop up: full test
// All New Case pop up tests in one file. Each describe block below was its own spec.

import Defaults from '../pageobjects/NewCaseDefaultsPage.js';
import TextFields from '../pageobjects/NewCaseTextFieldsPage.js';
import Details from '../pageobjects/NewCaseDetailsPage.js';
import Billing from '../pageobjects/NewCaseBillingPage.js';
import People from '../pageobjects/NewCasePeoplePage.js';
import Events from '../pageobjects/NewCaseEventsPage.js';
import Create from '../pageobjects/NewCaseCreatePage.js';
import Cancel from '../pageobjects/NewCaseCancelPage.js';
import { login } from '../pageobjects/Session.js';
import { clearField, isGreyedOut, readCounter, repeat, stamp } from '../pageobjects/Helpers.js';
import { NEW_CASE as S } from '../pageobjects/Selectors.js';

// Test data. Fill these in before running.
const CLIENT = 'BR Project Testing';                   // the test client
const COUNT_CLIENT = 'BR Test 2';                      // only the case-count test makes cases for this client
const ME = 'Bridger Radke';                            // the logged-in user
const USERS = [ME, 'Jeffrey Nielsen', 'Maxwell Thompson']; // three real users
const PARTIES = ['BR Test 2', 'BR Test 3', 'BR Test 4'];   // three existing clients
const EXPECTED_TYPES = [];                             // TODO: the case types the devs agreed on
const EXPECTED_STATUSES = [];                          // TODO: the statuses the devs agreed on
const ACCEPTABLE = 'Acceptable text for testing.';     // 28 characters

const noDupesOrBlanks = (list) => {
    expect(list.every((t) => t.length > 0)).toBe(true);
    expect(new Set(list).size).toBe(list.length);
};

describe('New Case pop up: full test', () => {
    before(async () => { await login(); });

    describe('New Case pop up: default state and layout', () => {
        beforeEach(async () => { await Defaults.open(); });

        it('opens with the New Case title and header buttons', async () => {
            await expect(Defaults.title).toHaveText('New Case');
            await expect(Defaults.applyTemplate).toBeDisplayed();
            await expect(Defaults.createBtn).toBeDisplayed();
            await expect(Defaults.cancelBtn).toBeDisplayed();
        });

        it('keeps Create greyed out and does nothing when clicked', async () => {
            expect(await isGreyedOut(Defaults.createBtn)).toBe(true);
            await Defaults.createBtn.click({ skipRelease: true }).catch(() => {});
            await expect(Defaults.window).toBeDisplayed();
        });

        it('shows every section', async () => {
            for (const section of Object.values(Defaults.sections)) {
                await expect(section).toBeDisplayed();
            }
        });

        it('shows the right placeholder text in every field', async () => {
            for (const [field, text] of Defaults.expectedPlaceholders) {
                await expect(field).toHaveAttribute('placeholder', text);
            }
            for (const [dropdown, text] of Defaults.expectedDropdownText) {
                await expect(dropdown).toHaveText(expect.stringContaining(text));
            }
        });

        it('marks only Case Name, Retained Date and Retained By as required', async () => {
            await expect(Defaults.requiredStars).toBeElementsArrayOfSize(3);
        });

        it('starts every counter at zero', async () => {
            expect(await readCounter(Defaults.descriptionCount)).toEqual({ used: 0, max: 200 });
            expect(await readCounter(Defaults.overviewCount)).toEqual({ used: 0, max: 2000 });
            expect(await readCounter(Defaults.noteCount)).toEqual({ used: 0, max: 2000 });
        });

        it('starts with billing off and Estimated Hours empty', async () => {
            await expect(Defaults.billingSwitch).not.toBeSelected();
            await expect(Defaults.estimatedHours).toHaveValue('');
        });

        it('starts with Add Note greyed out and no events', async () => {
            expect(await isGreyedOut(Defaults.addNote)).toBe(true);
            await expect(Defaults.noEvents).toBeDisplayed();
            await expect(Defaults.addEvent).toBeDisplayed();
        });

        it('opens and closes the pop up for each info icon', async () => {
            for (const [name, icon] of Object.entries(Defaults.infoIcons)) {
                const text = await Defaults.openInfo(icon);
                expect(text.length).toBeGreaterThan(0);
                await icon.click(); // a second click closes it
                await expect(Defaults.infoPopup).not.toBeDisplayed();
                console.log(`${name} info: ${text}`);
            }
        });

        it('keeps Create and Cancel reachable at 1024 x 768', async () => {
            await browser.setWindowSize(1024, 768);
            await Defaults.createBtn.scrollIntoView();
            await expect(Defaults.createBtn).toBeDisplayedInViewport();
            await expect(Defaults.cancelBtn).toBeDisplayedInViewport();
            await browser.maximizeWindow();
        });

        it('opens the Casey AI assistant from the bottom right button', async () => {
            await Defaults.caseyButton.click();
            await expect(Defaults.caseyPanel).toBeDisplayed();
            // Known issue: Casey's panel can cover parts of the window when scrolling.
        });

        // Manual only: the screen reader check and the Lighthouse accessibility check.
    });

    describe('New Case pop up: text fields and limits', () => {
        beforeEach(async () => { await TextFields.open(); });

        it('accepts special characters in Case Name, or shows an error', async () => {
            const name = `Smith & Sons, O'Brien v. "ACME" #2`;
            await TextFields.caseName.setValue(name);
            const kept = await TextFields.caseName.getValue();
            if (kept === name) {
                await expect(TextFields.caseNameError).not.toBeDisplayed();
            } else {
                await expect(TextFields.caseNameError).toBeDisplayed();
            }
        });

        for (const box of ['Description', 'Overview', 'Note']) {
            it(`${box}: stops at its limit, then counts normal text`, async () => {
                const { field, counter, max } = TextFields.limitedFields.find((f) => f.name === box);

                await field.setValue(repeat(max));
                expect(await readCounter(counter)).toEqual({ used: max, max });

                await field.addValue('b');
                expect((await field.getValue()).length).toBe(max);
                expect(await readCounter(counter)).toEqual({ used: max, max });

                await TextFields.replaceText(field, ACCEPTABLE);
                await expect(field).toHaveValue(ACCEPTABLE);
                expect(await readCounter(counter)).toEqual({ used: ACCEPTABLE.length, max });
            });
        }

        it('saves the text exactly as typed', async () => {
            const name = stamp('text');
            await TextFields.description.setValue(ACCEPTABLE);
            await TextFields.overview.setValue(ACCEPTABLE);
            await TextFields.fillRequired(name);
            await TextFields.create();
            await TextFields.openCase(name);
            await expect(TextFields.caseName).toHaveValue(name);
            await expect(TextFields.description).toHaveValue(ACCEPTABLE);
            await expect(TextFields.overview).toHaveValue(ACCEPTABLE);
        });
    });

    describe('New Case pop up: date, client, contacts, type and status', () => {
        beforeEach(async () => { await Details.open(); });

        it('picks a date from the calendar and closes it with Escape or a click away', async () => {
            await Details.retainedDateIcon.click();
            await expect(Details.calendarToday).toBeDisplayed();
            await Details.calendarToday.click();
            await expect(Details.calendarToday).not.toBeDisplayed();
            const picked = await Details.retainedDate.getValue();
            expect(picked).not.toBe('');

            await Details.retainedDateIcon.click();
            await browser.keys('Escape');
            await expect(Details.calendarToday).not.toBeDisplayed();

            await Details.retainedDateIcon.click();
            await Details.overview.click();
            await expect(Details.calendarToday).not.toBeDisplayed();
            await expect(Details.retainedDate).toHaveValue(picked);
        });

        it('lists clients with no blanks or duplicates', async () => {
            const clients = await Details.listOptions(Details.retainedBy);
            noDupesOrBlanks(clients);
            expect(clients).toContain(CLIENT);
            // TODO: compare against the names on account/clientsParties
        });

        it('adds a new contact to the client', async () => {
            await Details.pick(Details.retainedBy, CLIENT);
            await expect(Details.retainedBy).toHaveText(expect.stringContaining(CLIENT));
            await expect(Details.contactsCard).toBeDisplayed();

            const contact = stamp('contact');
            await Details.addNewContact(contact);
            // The contact takes a moment to show up after it saves.
            await browser.waitUntil(async () => (await Details.contactNames()).includes(contact), {
                timeoutMsg: `"${contact}" never showed in the Contacts card`,
            });
        });

        it('lists the agreed case types and statuses and keeps the pick', async () => {
            const types = await Details.listOptions(Details.type);
            noDupesOrBlanks(types);
            if (EXPECTED_TYPES.length) expect(types).toEqual(EXPECTED_TYPES);
            const type = await Details.pickFirst(Details.type);
            await expect(Details.type).toHaveText(expect.stringContaining(type));

            const statuses = await Details.listOptions(Details.status);
            noDupesOrBlanks(statuses);
            if (EXPECTED_STATUSES.length) expect(statuses).toEqual(EXPECTED_STATUSES);
            const status = await Details.pickFirst(Details.status);
            await expect(Details.status).toHaveText(expect.stringContaining(status));
        });

        it('saves the date, client, type and status on the case', async () => {
            const name = stamp('fields');
            await Details.fillRequired(name, CLIENT);
            const type = await Details.pickFirst(Details.type);
            const status = await Details.pickFirst(Details.status);
            const date = await Details.retainedDate.getValue();
            await Details.create();
            await Details.openCase(name);
            await expect(Details.retainedDate).toHaveValue(date);
            await expect($('body')).toHaveText(expect.stringContaining(CLIENT));
            await expect(Details.type).toHaveText(expect.stringContaining(type));
            await expect(Details.status).toHaveText(expect.stringContaining(status));
        });
    });

    describe('New Case pop up: billing', () => {
        beforeEach(async () => { await Billing.open(); });

        it('switches between Billed Hourly and Fixed Fee', async () => {
            expect(await Billing.isFixedFee()).toBe(false);
            await Billing.billingSwitch.click();
            expect(await Billing.isFixedFee()).toBe(true);
            await Billing.billingSwitch.click();
            expect(await Billing.isFixedFee()).toBe(false);
            await expect(Billing.estimatedHours).toBeDisplayed();
        });

        it('logs what Estimated Hours does with 1.5 and 0', async () => {
            // Confirm with the devs which result is intended, then turn these into expects.
            console.log('1.5 kept as:', await Billing.tryHours('1.5'));
            console.log('0 kept as:', await Billing.tryHours('0'));
        });

        it('saves a case with hourly billing and 10 hours', async () => {
            const name = stamp('hourly');
            await Billing.tryHours('10');
            await Billing.fillRequired(name);
            await Billing.create();
            await Billing.openCase(name);
            await expect(Billing.estimatedHours).toHaveValue('10');
        });

        it('formats fixed fee amounts and rejects bad ones', async () => {
            await Billing.switchToFixedFee();
            expect(await Billing.tryFee('2500')).toContain('2,500');
            expect(await Billing.tryFee('2500.50')).toContain('2,500.50');
            expect(await Billing.tryFee('-100')).not.toBe('-100');
            expect(await Billing.tryFee('abc')).not.toContain('abc');
        });

        it('saves a case with fixed fee billing of 2500', async () => {
            const name = stamp('fixed');
            await Billing.switchToFixedFee();
            await Billing.tryFee('2500');
            await Billing.fillRequired(name);
            await Billing.create();
            await Billing.openCase(name);
            await expect(Billing.fixedFee).toHaveValue(expect.stringContaining('2,500'));
        });
    });

    describe('New Case pop up: Assigned To and Affiliated Parties', () => {
        beforeEach(async () => { await People.open(); });

        it('closes the user picker without assigning anyone', async () => {
            await People.assignCase.click();
            await expect(People.userPicker).toBeDisplayed();
            await People.userPickerClose.click();
            await expect(People.assignedUsers).toBeElementsArrayOfSize(0);
        });

        it('assigns users, blocks duplicates and removes one', async () => {
            for (const user of USERS) await People.assignUser(user);
            let names = await People.assignedNames();
            USERS.forEach((u) => expect(names.join(' ')).toContain(u));

            // The picker leaves out anyone already assigned, so nobody can be added twice.
            await People.assignCase.click();
            const offered = await People.pickerNames();
            USERS.forEach((u) => expect(offered).not.toContain(u));
            await People.userPickerClose.click();
            await People.userPicker.waitForDisplayed({ reverse: true });

            await People.removeUser(USERS[1]);
            names = await People.assignedNames();
            expect(names.join(' ')).not.toContain(USERS[1]);
        });

        it('blocks adding with no party picked and adds nothing on cancel', async () => {
            await People.addAffiliated.click();
            await expect(People.partySave).toBeDisplayed();
            expect(await isGreyedOut(People.partySave)).toBe(true);
            await $(S.pickerPerson(PARTIES[0])).click();
            expect(await isGreyedOut(People.partySave)).toBe(false);
            await People.partyCancel.click();
            await expect(People.parties).toBeElementsArrayOfSize(0);
        });

        it('adds parties, blocks duplicates and removes one, then saves', async () => {
            for (const party of PARTIES) await People.addParty(party);
            await expect(People.parties).toBeElementsArrayOfSize(3);
            expect(await People.partyNames()).toEqual(expect.arrayContaining(PARTIES));

            // The picker leaves out parties already added, so none can be added twice.
            await People.addAffiliated.click();
            const offered = await People.pickerNames();
            PARTIES.forEach((p) => expect(offered).not.toContain(p));
            await People.partyCancel.click();
            await People.partyCancel.waitForDisplayed({ reverse: true });

            await People.removeParty(PARTIES[1]);
            await expect(People.parties).toBeElementsArrayOfSize(2);

            await People.assignUser(USERS[0]);
            const name = stamp('people');
            await People.fillRequired(name);
            await People.create();
            await People.openCase(name);
            await expect(People.parties).toBeElementsArrayOfSize(2);
            expect((await People.partyNames()).sort()).toEqual([PARTIES[0], PARTIES[2]]);
            await expect(People.assignedUsers).toBeElementsArrayOfSize(1);
            expect((await People.assignedNames()).join(' ')).toContain(USERS[0]);
        });
    });

    describe('New Case pop up: Events card', () => {
        beforeEach(async () => { await Events.open(); });

        it('starts empty and blocks saving an empty event', async () => {
            await expect(Events.noEvents).toBeDisplayed();
            await Events.addEvent.click();
            await expect(Events.eventForm).toBeDisplayed();
            if (!(await isGreyedOut(Events.eventSave))) {
                await Events.eventSave.click();
                expect((await Events.eventErrors).length).toBeGreaterThan(0);
            }
            await expect(Events.eventItems).toBeElementsArrayOfSize(0);
        });

        it('fills every field, saves the event and keeps it on the case', async () => {
            const title = 'Client meeting';
            await Events.addEvent.click();
            await Events.eventTitle.setValue(title);
            await expect(Events.eventTitle).toHaveValue(title);

            await Events.pickDay(Events.eventStart, 15, true);
            await Events.pickDay(Events.eventEnd, 16, true);
            await expect(Events.eventStart).not.toHaveValue('');
            await expect(Events.eventEnd).not.toHaveValue('');

            await Events.fillOtherInputs();
            const before = await Events.eventBillable.isSelected();
            await Events.eventBillable.click();
            expect(await Events.eventBillable.isSelected()).toBe(!before);
            await Events.checkAllBoxes();

            await Events.discussion.click();
            await Events.comment.click();
            await Events.comment.setValue('Auto comment');
            await expect(Events.comment).toHaveValue('Auto comment');

            await Events.eventSave.click();
            await expect(Events.eventForm).not.toBeDisplayed();
            await expect(Events.eventItems).toBeElementsArrayOfSize(1);
            await expect(Events.noEvents).not.toBeDisplayed();

            const name = stamp('events');
            await Events.fillRequired(name);
            await Events.create();
            await Events.openCase(name);
            await Events.openCaseTab('caseEvents');
            await expect(Events.eventRow(title)).toBeDisplayed();

            await Events.deleteEvent(title);
            await expect(Events.eventRow(title)).not.toBeDisplayed();
        });
    });

    describe('New Case pop up: required fields, creating and saving', () => {
        beforeEach(async () => { await Create.open(); });

        it('greys out Create whenever a required field is cleared, and re-enables it when refilled', async () => {
            await Create.fillRequired('Smith v. Jones', CLIENT);
            expect(await isGreyedOut(Create.createBtn)).toBe(false);

            // Step 6: Case Name
            await clearField(Create.caseName);
            expect(await isGreyedOut(Create.createBtn)).toBe(true);
            await Create.caseName.setValue('Smith v. Jones');
            expect(await isGreyedOut(Create.createBtn)).toBe(false);

            // Step 7: Retained Date (only if it can be cleared)
            if (await Create.clearRetainedDate()) {
                expect(await isGreyedOut(Create.createBtn)).toBe(true);
                await Create.pickToday();
                expect(await isGreyedOut(Create.createBtn)).toBe(false);
            }

            // Step 8: Retained By (only if it can be cleared)
            if (await Create.clearRetainedBy()) {
                expect(await isGreyedOut(Create.createBtn)).toBe(true);
                await Create.pick(Create.retainedBy, CLIENT);
                expect(await isGreyedOut(Create.createBtn)).toBe(false);
            }
        });

        it('creates a case with only the required fields and adds it to the client', async () => {
            const before = await Create.activeCaseCount(COUNT_CLIENT);
            await Create.open();

            // Step 9
            const name = stamp('min');
            await Create.fillRequired(name, COUNT_CLIENT);
            await Create.create();
            await expect(Create.successToast).toBeDisplayed();

            // Step 10
            expect(await Create.countCases(name)).toBe(1);
            await Create.openCase(name);
            await expect($('body')).toHaveText(expect.stringContaining(COUNT_CLIENT));

            // Step 11
            expect(await Create.activeCaseCount(COUNT_CLIENT)).toBe(before + 1);
        });

        it('saves every field and keeps them after a refresh', async () => {
            // Step 12
            const name = stamp('full');
            const { type, status } = await Create.fillEveryField(name, CLIENT);
            expect(await readCounter(Create.descriptionCount)).toEqual({ used: 16, max: 200 });
            expect(await readCounter(Create.overviewCount)).toEqual({ used: 13, max: 2000 });

            // Step 13
            const user = ME;
            await Create.assignUser(user);
            await Create.addANote('Auto note');
            await Create.create();
            await expect(Create.successToast).toBeDisplayed();

            // Steps 14 and 15
            const checkEverything = async () => {
                await Create.openCaseTab('caseInfo');
                await expect(Create.caseName).toHaveValue(name);
                await expect(Create.type).toHaveText(expect.stringContaining(type));
                await expect(Create.status).toHaveText(expect.stringContaining(status));
                await expect(Create.estimatedHours).toHaveValue('12');
                await expect(Create.description).toHaveValue('Auto description');
                await expect(Create.overview).toHaveValue('Auto overview');
                await expect($('body')).toHaveText(expect.stringContaining(CLIENT));
                await expect($(S.sectionAssigned)).toHaveText(expect.stringContaining(user));
                await Create.openCaseTab('caseNotes');
                await expect($('body')).toHaveText(expect.stringContaining('Auto note'));
            };
            await Create.openCase(name);
            await checkEverything();
            await browser.refresh();
            await checkEverything();
        });

        it('creates only one case on a double-click', async () => {
            // Step 16
            const name = stamp('dbl');
            await Create.fillRequired(name, CLIENT);
            await Create.createBtn.doubleClick();
            await Create.window.waitForDisplayed({ reverse: true });
            expect(await Create.countCases(name)).toBe(1);
        });
    });

    describe('New Case pop up: Cancel and no templates', () => {
        beforeEach(async () => { await Cancel.open(); });

        it('closes the empty form with Cancel', async () => {
            // Step 1
            await Cancel.cancelBtn.click();
            await Cancel.window.waitForDisplayed({ reverse: true });
            await expect(browser).toHaveUrl(expect.stringContaining(S.casesPagePath));
        });

        it('shows a no-templates message or a disabled button', async () => {
            // Step 2
            if (await isGreyedOut(Cancel.applyTemplate)) return;
            await Cancel.applyTemplate.click();
            await expect(Cancel.noTemplates).toBeDisplayed();
            await expect(Cancel.templateOptions).toBeElementsArrayOfSize(0);
        });

        it('discards a filled form on Cancel and reopens blank', async () => {
            // Step 3
            const name = stamp('cancel');
            await Cancel.fillEverything(name);
            await Cancel.cancelBtn.click();
            await Cancel.acceptDiscardIfShown();
            await Cancel.window.waitForDisplayed({ reverse: true });

            // Step 4
            expect(await Cancel.countCases(name)).toBe(0);

            // Step 5
            await Cancel.open();
            await expect(Cancel.caseName).toHaveValue('');
            await expect(Cancel.description).toHaveValue('');
            await expect(Cancel.overview).toHaveValue('');
            expect((await readCounter(Cancel.descriptionCount)).used).toBe(0);
            expect((await readCounter(Cancel.overviewCount)).used).toBe(0);
            expect((await readCounter(Cancel.noteCount)).used).toBe(0);
        });

        it('creates nothing when leaving with Escape, Back or Refresh', async () => {
            const names = { escape: stamp('escape'), back: stamp('back'), refresh: stamp('refresh') };

            // Step 6: Escape
            await Cancel.caseName.setValue(names.escape);
            await browser.keys('Escape');
            const escPrompt = await Cancel.acceptDiscardIfShown();
            console.log('Escape:', escPrompt ? 'discard prompt shown' : 'no prompt');

            // Step 7: browser Back
            await Cancel.open();
            await Cancel.caseName.setValue(names.back);
            await browser.back();
            console.log('Back:', (await Cancel.leaveWarningShown()) ? 'leave-page warning shown' : 'no warning');

            // Step 8: Refresh
            await Cancel.open();
            await Cancel.caseName.setValue(names.refresh);
            await browser.refresh();
            console.log('Refresh:', (await Cancel.leaveWarningShown()) ? 'leave-page warning shown' : 'no warning');

            // Step 9
            for (const name of Object.values(names)) {
                expect(await Cancel.countCases(name)).toBe(0);
            }
        });
    });
});
