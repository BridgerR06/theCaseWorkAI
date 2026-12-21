// Add Task pop up: full test
// All Add Task pop up tests in one file. Each describe block below was its own spec.

import Defaults from '../pageobjects/AddTaskDefaultsPage.js';
import TextFields from '../pageobjects/AddTaskTextFieldsPage.js';
import Fields from '../pageobjects/AddTaskFieldsPage.js';
import Tabs from '../pageobjects/AddTaskTabsPage.js';
import Save from '../pageobjects/AddTaskSavePage.js';
import { login } from '../pageobjects/Session.js';
import {
    clearDialogs, clearField, dialogsSeen, isGreyedOut, readCounter, repeat, stamp, whileOffline,
} from '../pageobjects/Helpers.js';

// Test data. Fill these in before running.
const ME = 'Bridger Radke';     // TODO: the logged-in user's display name
const OTHER_USER = 'Jeffrey Nielsen'; // another real user
const TEST_CASE = undefined;    // TODO: a case name, or leave undefined to pick the first
const SCRIPT = '<script>alert(1)</script> <b>x</b>';

const noDupesOrBlanks = (list) => {
    expect(list.every((t) => t.length > 0)).toBe(true);
    expect(new Set(list).size).toBe(list.length);
};

describe('Add Task pop up: full test', () => {
    before(async () => { await login(); });

    describe('Add Task pop up: default state and required fields', () => {
        beforeEach(async () => { await Defaults.open(); });

        it('opens in its default state', async () => {
            await expect(Defaults.header).toHaveText(expect.stringContaining('Add Task'));
            await expect(Defaults.title).toHaveValue('');
            await expect(Defaults.title).toHaveAttribute('placeholder', 'Enter Task Title');
            await expect(Defaults.assignedTo).toHaveText(expect.stringContaining(ME));
            expect(await Defaults.billable.isSelected()).toBe(false);
            expect(await Defaults.isSelectedTab(Defaults.tabDetails)).toBe(true);
            await expect(Defaults.description).toHaveValue('');
            await expect(Defaults.results).toHaveValue('');
            await expect(Defaults.dueBy).toHaveAttribute('placeholder', 'Select a date...');
            await expect(Defaults.category).toHaveValue('');
            await expect(Defaults.estimatedHours).toHaveValue('0');
            await expect(Defaults.caseSelect).toHaveText(expect.stringContaining('Select a Case'));
        });

        it('starts the counters at zero', async () => {
            expect(await readCounter(Defaults.descriptionCount)).toEqual({ used: 0, max: 500 });
            expect(await readCounter(Defaults.resultsCount)).toEqual({ used: 0, max: 800 });
        });

        it('shows the required messages, Save greyed out and Close active', async () => {
            // If the messages only show after a field is touched, click in and out of each first.
            for (const { error, message } of Defaults.requiredFields) {
                await expect(error).toHaveText(expect.stringContaining(message));
            }
            expect(await isGreyedOut(Defaults.saveBtn)).toBe(true);
            await expect(Defaults.closeBtn).toBeEnabled();
        });

        it('clears each message as its field is filled and enables Save at the end', async () => {
            await Defaults.title.setValue('Test task');
            await expect(Defaults.titleError).not.toBeDisplayed();
            expect(await isGreyedOut(Defaults.saveBtn)).toBe(true);

            await Defaults.description.setValue('Test description');
            await expect(Defaults.descriptionError).not.toBeDisplayed();
            expect(await isGreyedOut(Defaults.saveBtn)).toBe(true);

            await Defaults.pickFirst(Defaults.caseSelect);
            await expect(Defaults.caseError).not.toBeDisplayed();
            expect(await isGreyedOut(Defaults.saveBtn)).toBe(false);

            await clearField(Defaults.title);
            await expect(Defaults.titleError).toBeDisplayed();
            expect(await isGreyedOut(Defaults.saveBtn)).toBe(true);
        });

        it('does not count spaces alone as a title or description', async () => {
            await Defaults.title.setValue('   ');
            await Defaults.description.setValue('   ');
            await Defaults.pickFirst(Defaults.caseSelect);
            expect(await isGreyedOut(Defaults.saveBtn)).toBe(true);
        });
    });

    describe('Add Task pop up: text limits and inputs', () => {
        beforeEach(async () => { await TextFields.open(); });

        it('keeps special characters in Task Title exactly as typed', async () => {
            const title = `Call O'Brien & Sons re: "ACME" #2`;
            await TextFields.title.setValue(title);
            await expect(TextFields.title).toHaveValue(title);
        });

        it('logs how long a title can be', async () => {
            // Confirm the real limit, then turn this into an expect.
            await TextFields.title.setValue(repeat(1000));
            console.log('Title kept', (await TextFields.title.getValue()).length, 'characters');
        });

        for (const box of ['Description', 'Results']) {
            it(`${box}: counts, stops at its limit and trims a paste`, async () => {
                const { field, counter, max } = TextFields.limitedFields.find((f) => f.name === box);

                await field.setValue('hello');
                expect(await readCounter(counter)).toEqual({ used: 5, max });

                await TextFields.replaceText(field, repeat(max));
                expect(await readCounter(counter)).toEqual({ used: max, max });
                await field.addValue('b');
                expect((await field.getValue()).length).toBe(max);

                await TextFields.replaceText(field, repeat(max + 100));
                const kept = (await field.getValue()).length;
                expect(kept).toBeLessThanOrEqual(max);
                expect((await readCounter(counter)).used).toBe(kept);
            });
        }

        it('counts line breaks the same way every time', async () => {
            await TextFields.description.setValue('Line one');
            await browser.keys('Enter');
            await TextFields.description.addValue('Line two');
            const { used } = await readCounter(TextFields.descriptionCount);
            expect([16, 17]).toContain(used); // TODO: confirm whether a line break counts as 1
        });

        it('shows script and HTML as plain text and saves it unchanged', async () => {
            const title = `${stamp('script')} ${SCRIPT}`;
            clearDialogs();
            await TextFields.title.setValue(title);
            await TextFields.description.setValue(SCRIPT);
            await TextFields.results.setValue(SCRIPT);
            await TextFields.category.setValue('Research');
            await TextFields.pickFirst(TextFields.caseSelect);
            await TextFields.save();
            await TextFields.openTask(title);
            await expect($('body')).toHaveText(expect.stringContaining('<script>'));

            // An alert would mean the script ran, either in the form or on the saved task.
            expect(dialogsSeen()).toEqual([]);
        });
    });

    describe('Add Task pop up: Assigned To, Due By, Estimated Hours, Case and Billable', () => {
        beforeEach(async () => { await Fields.open(); });

        it('lists users and assigns a different one', async () => {
            const users = await Fields.listOptions(Fields.assignedTo);
            noDupesOrBlanks(users);
            const other = users.find((u) => !u.includes(ME));
            expect(other).toBeDefined(); // needs at least one other user to assign
            await Fields.pick(Fields.assignedTo, other);
            await expect(Fields.assignedTo).toHaveText(expect.stringContaining(other));
        });

        it('picks and types valid dates and rejects invalid ones', async () => {
            await Fields.pick15thNextMonth();
            await expect(Fields.dueBy).not.toHaveValue('');

            expect(await Fields.tryDate('12/31/2026')).not.toBe('');
            expect(await Fields.tryDate('13/45/2026')).not.toBe('13/45/2026');
            expect(await Fields.tryDate('abc')).not.toBe('abc');
        });

        it('rejects negative numbers and letters in Estimated Hours', async () => {
            expect(await Fields.tryHours('-3')).not.toBe('-3');
            expect(await Fields.tryHours('abc')).not.toBe('abc');
        });

        it('logs what Estimated Hours does with 2.5, blank and 999999', async () => {
            // Confirm the intended behavior, then turn these into expects.
            console.log('2.5 kept as:', await Fields.tryHours('2.5'));
            console.log('blank kept as:', await Fields.tryHours(''));
            console.log('999999 kept as:', await Fields.tryHours('999999'));
        });

        it('lists cases and lets you change the pick', async () => {
            const cases = await Fields.listOptions(Fields.caseSelect);
            noDupesOrBlanks(cases);
            expect(cases.length).toBeGreaterThan(1);
            await Fields.pick(Fields.caseSelect, cases[0]);
            await expect(Fields.caseSelect).toHaveText(expect.stringContaining(cases[0]));
            await Fields.pick(Fields.caseSelect, cases[1]);
            await expect(Fields.caseSelect).toHaveText(expect.stringContaining(cases[1]));
        });

        it('checks and unchecks Billable', async () => {
            await Fields.billable.click();
            expect(await Fields.isBillableChecked()).toBe(true);
            await Fields.billableLabel.click();
            console.log('After clicking the label, Billable is', await Fields.isBillableChecked()); // TODO: confirm
        });
    });

    describe('Add Task pop up: Discussion and Documents tabs', () => {
        beforeEach(async () => { await Tabs.open(); });

        it('posts a comment, blocks an empty one, opens Documents and keeps Details', async () => {
            await Tabs.title.setValue('Tab test');
            await Tabs.description.setValue('Tab description');

            await Tabs.tabDiscussion.click();
            expect(await Tabs.isSelectedTab(Tabs.tabDiscussion)).toBe(true);

            await Tabs.postComment('First comment');
            await expect(Tabs.comments).toBeElementsArrayOfSize(1);
            await expect(Tabs.comments[0]).toHaveText(expect.stringContaining('First comment'));
            await expect(Tabs.commentInput).toHaveValue('');

            await Tabs.postComment('');
            await expect(Tabs.comments).toBeElementsArrayOfSize(1);

            await Tabs.tabDocuments.click();
            expect(await Tabs.isSelectedTab(Tabs.tabDocuments)).toBe(true);
            await expect(Tabs.documentsArea).toBeDisplayed();

            await Tabs.tabDetails.click();
            expect(await Tabs.isSelectedTab(Tabs.tabDetails)).toBe(true);
            await expect(Tabs.title).toHaveValue('Tab test');
            await expect(Tabs.description).toHaveValue('Tab description');
        });
    });

    describe('Add Task pop up: saving and closing', () => {
        beforeEach(async () => { await Save.open(); });

        it('saves every field and keeps them after a refresh', async () => {
            const title = stamp('task');
            await Save.fillEverything({ title, user: OTHER_USER, caseName: TEST_CASE });
            await Save.save();
            await expect(Save.successToast).toBeDisplayed();

            await Save.openTask(title);
            const body = $('body');
            for (const value of [title, 'Auto description', 'Auto results', 'Research', OTHER_USER]) {
                await expect(body).toHaveText(expect.stringContaining(value));
            }
            await browser.refresh();
            await Save.openTask(title);
            await expect(body).toHaveText(expect.stringContaining('Auto results'));
        });

        it('saves a task with only the required fields', async () => {
            const title = stamp('min');
            await Save.fillRequired(title, 'Auto description', TEST_CASE);
            await Save.save();
            await Save.openTask(title);
            await expect($('body')).toHaveText(expect.stringContaining(title));
            // TODO: check Assigned To is you, Estimated Hours is 0 and Billable is unchecked
        });

        it('creates only one task on a double-click', async () => {
            const title = stamp('dbl');
            await Save.fillRequired(title, 'Auto description', TEST_CASE);
            await Save.saveBtn.doubleClick();
            await Save.window.waitForDisplayed({ reverse: true });
            expect(await Save.countTasks(title)).toBe(1);
        });

        it('shows an error and keeps the form when offline', async () => {
            const title = stamp('offline');
            await Save.fillRequired(title, 'Auto description', TEST_CASE);
            await whileOffline(async () => {
                await Save.saveBtn.click();
                await expect(Save.errorToast).toBeDisplayed();
                await expect(Save.window).toBeDisplayed();
                await expect(Save.title).toHaveValue(title);
            });
        });

        it('creates nothing on Close and reopens blank', async () => {
            const title = stamp('close');
            await Save.fillEverything({ title, user: OTHER_USER, caseName: TEST_CASE });
            await Save.closeBtn.click();
            // TODO: accept a "discard changes?" prompt here if the app shows one
            await Save.window.waitForDisplayed({ reverse: true });
            expect(await Save.countTasks(title)).toBe(0);

            await Save.open();
            await expect(Save.title).toHaveValue('');
            await expect(Save.estimatedHours).toHaveValue('0');
            expect(await Save.billable.isSelected()).toBe(false);
        });

        it('creates nothing on Escape', async () => {
            const title = stamp('escape');
            await Save.title.setValue(title);
            await browser.keys('Escape');
            await Save.window.waitForDisplayed({ reverse: true });
            expect(await Save.countTasks(title)).toBe(0);
        });
    });
});
