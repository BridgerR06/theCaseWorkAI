// Every selector for the New Case and Add Task tests lives here.
// They were checked against the live site. Any still marked TODO is a placeholder.

const tid = (id) => `[data-testid="${id}"]`;
// The same, but only inside the open pop up (some ids are also on the page behind it).
const inDialog = (inner) => `[role="dialog"] ${inner}`;
const dialogWith = (id) => `[role="dialog"]:has([data-testid="${id}"])`;
const dialogTab = (name) => `//*[@role="dialog"]//button[@role="tab"][contains(., "${name}")]`;
// Finds `inner` in the same labelled field (label, input, hint) as the element with this data-testid.
const inField = (id, inner) => `.fui-Field:has([data-testid="${id}"]) ${inner}`;

export const LOGIN = {
    path: '', // TODO: login page path, relative to BASE_URL
    username: tid('login-username'),
    password: tid('login-password'),
    submit: tid('login-submit'),
    // The login page shows the same logo, so only match the one in the top bar you get after login.
    appLogo: 'header [data-testid="app-logo"]',
};

export const COMMON = {
    // Date picker (Fluent UI calendar). It has no data-testids, so these use its class names,
    // titles and aria-labels (days are labelled like "21, December, 2026").
    calendarToday: 'button.fui-CalendarDayGrid__dayIsToday',
    // Skips the greyed-out days from the previous and next month, so each day matches once.
    calendarDay: (day) => `//td[@role="gridcell"][not(contains(@class,"dayOutsideNavigatedMonth"))]//button[starts-with(@aria-label,"${day}, ")]`,
    calendarNext: '.fui-CalendarDay button[title^="Go to next month"]',
    calendarPrev: '.fui-CalendarDay button[title^="Go to previous month"]',
    // Exact text match: $() throws if more than one element matches, so "contains" would
    // break if "BR Project Testing" were also part of a longer name.
    // Clients show their initials before the name, so this also matches on the name alone.
    option: (text) => `//*[@role="option"][normalize-space()="${text}" or .//*[contains(@class,"fui-Persona__primaryText")][normalize-space()="${text}"]]`,
    // Matches EVERY option. Use with $$(), e.g. $$(C.options)[0]; never with $().
    // Skips the "Add New ..." choice at the top, which isn't a real value.
    options: '[role="option"]:not([data-testid*="add-new"])',
    confirmYes: tid('confirmation-dialog-confirm-button'), // "Are you sure?" pop up
    // The "Discard changes?" pop up. Add Task shows it; New Case closed without asking.
    discardPrompt: '//*[contains(@class,"fui-DialogTitle")][contains(., "Discard changes?")]',
    discardConfirm: '//*[contains(@class,"fui-DialogTitle")][contains(., "Discard changes?")]/following::button[normalize-space()="Yes"][1]',
    // Messages in the corner. A save says "Case Created" or "Task Created".
    successToast: '//*[contains(concat(" ", @class, " "), " fui-ToastTitle ")][contains(., "Created")]',
    errorToast: '//*[contains(concat(" ", @class, " "), " fui-ToastTitle ")][not(contains(., "Created"))]', // e.g. "Error Creating Case"
};

export const NEW_CASE = {
    casesPagePath: 'cases', // https://app.thecasework.com/cases
    openButton: tid('cases-page-create-case-button'),
    // Cancel is only there while the window is open. The heading can't be used for this,
    // because it changes from "New Case" to the case name as you type it.
    window: tid('add-case-cancel-button'),
    title: '//span[contains(@class,"fui-Title2")][normalize-space()="New Case"]',

    // Header buttons
    applyTemplate: tid('add-case-apply-template'),
    createBtn: tid('add-case-create-button'),
    cancelBtn: tid('add-case-cancel-button'),

    // Section headings
    sectionCaseInfo: tid('case-info-card'),
    sectionAssigned: tid('case-assigned-to-card'),
    sectionAffiliated: tid('case-affiliated-parties-card'),
    sectionNotes: '//*[contains(@class,"fui-InfoLabel__label")][normalize-space()="Notes"]',
    sectionEvents: '//*[contains(@class,"fui-InfoLabel__label")][normalize-space()="Events"]',

    // Case Info fields
    caseName: tid('case-info-card-name-input'),
    retainedDate: tid('case-retained-date-picker'),
    retainedDateIcon: '[data-testid="case-retained-date-picker"] + [role="button"]',
    type: tid('case-type-combobox'),
    status: tid('case-status-dropdown'),
    retainedBy: tid('client-party-dropdown'),
    description: tid('case-info-card-short-description-input'),
    descriptionCount: inField('case-info-card-short-description-input', '.fui-Field__hint'),
    overview: tid('case-info-card-overview-input'),
    overviewCount: inField('case-info-card-overview-input', '.fui-Field__hint'),
    requiredStars: '.fui-Label__required', // the red * after labels
    infoIconType: inField('case-type-combobox', '.fui-InfoLabel__infoButton'),
    infoIconStatus: inField('case-status-dropdown', '.fui-InfoLabel__infoButton'),
    infoIconRetainedBy: inField('client-party-dropdown', '.fui-InfoLabel__infoButton'),
    infoPopup: '.fui-InfoButton__info', // the pop up an info icon opens when clicked

    // Billing
    billingSwitch: tid('case-info-card-fixed-fee-switch'),
    billedHourlyLabel: '//*[@data-testid="case-info-card"]//span[normalize-space()="Billed Hourly"]',
    fixedFeeLabel: inField('case-info-card-fixed-fee-switch', '.fui-Switch__label'),
    estimatedHours: tid('case-info-card-estimated-hours-input'),
    fixedFee: tid('case-info-card-fixed-fee-input'),

    // Contacts card
    contactsCard: '//*[@data-testid="case-info-card"]//span[text()="Contacts"]',
    contactItems: '[data-testid="case-info-card"] .fui-Persona__primaryText', // the contact names
    addContact: '[data-testid="case-info-card"] [data-testid="party-control-add-contact-button"]',
    contactSlider: tid('select-contacts-create-new-contact-link'),
    contactName: tid('select-contacts-name-input'),
    contactCreate: tid('select-contacts-submit-button'),
    contactCancel: tid('select-contacts-cancel-button'),

    // Assigned To
    assignCase: tid('case-assigned-to-add-btn'),
    userPicker: dialogWith('select-users-dialog-submit'),
    userPickerConfirm: tid('select-users-dialog-submit'),
    userPickerClose: tid('select-users-dialog-cancel'),
    assignedUsers: '[data-testid="case-assigned-to-content"] .fui-Persona',
    removeAssigned: (name) => `//*[@data-testid="case-assigned-to-card"]//*[contains(@class,"fui-Persona__primaryText")][normalize-space()="${name}"]/following::button[@data-testid="person-control-delete-button"][1]`,
    pickerPerson: (name) => `//*[@role="dialog"]//*[contains(@class,"fui-Persona__primaryText")][normalize-space()="${name}"]`,
    pickerNames: inDialog('.fui-Persona__primaryText'), // everyone offered in an open picker

    // Affiliated Parties
    addAffiliated: tid('case-affiliated-parties-add-btn'),
    partySave: tid('affiliated-party-dialog-add-party-button'),
    partyCancel: tid('affiliated-party-dialog-cancel-button'),
    parties: '[data-testid="case-affiliated-parties-card"] [data-testid="party-control-dismiss-button"]', // one per party
    partyAvatars: '[data-testid="case-affiliated-parties-card"] .fui-Avatar[aria-label]', // labelled with the party's name
    removeParty: (name) => `//*[@data-testid="case-affiliated-parties-card"]//span[text()="${name}"]/following::button[@data-testid="party-control-dismiss-button"][1]`,

    // Notes
    noteText: tid('case-note-input'),
    noteCount: inField('case-note-input', '.fui-Field__hint'),
    addNote: tid('case-note-add-button'),

    // Events
    noEvents: '//*[text()[normalize-space()="No Events Scheduled yet"]]', // the element holding the text itself
    addEvent: tid('case-events-add-event-btn'),
    eventForm: dialogWith('event-save-button'),
    eventTitle: tid('editable-label-event'),
    eventStart: inDialog('input[name="startDateTime"]'),
    eventEnd: inDialog('input[name="endDateTime"]'),
    eventUser: inDialog('[data-testid="user-filter-menu"]'),
    eventOtherInputs: inDialog('input[type="text"]:not([role="combobox"]):not([data-testid="editable-label-event"])'),
    eventBillable: inDialog('input[name="billable"]'),
    eventCheckboxes: inDialog('input[type="checkbox"]:not([name="billable"])'),
    eventDiscussion: dialogTab('Discussion'),
    eventComment: inDialog('[data-testid="case-note-input"]'),
    eventSave: tid('event-save-button'),
    eventErrors: inDialog('.fui-Field__validationMessage'),
    fieldErrors: '.fui-Field__validationMessage', // any field error message (use with $$)
    eventItems: tid('event-actions-menu-trigger'), // one per event added in the New Case window
    // On a saved case, events are rows in a table on its Events tab.
    eventRow: (title) => `//*[@role="row"][contains(., "${title}")]`,
    deleteEvent: (title) => `//*[@role="row"][contains(., "${title}")]//button[@aria-label="Delete"]`,

    // Case list and opened case
    caseListSearch: tid('search-input'),
    caseRow: (name) => `//*[@role="gridcell"]//button[contains(@class,"fui-Link")][contains(., "${name}")]`, // the name link in the list
    caseRows: '[role="gridcell"] button.fui-Link', // every case in the list (use with $$)
    caseHeaderName: '.fui-Title2',
    // Tabs on an opened case: caseInfo, caseTasks, caseEvents, caseNotes, ...
    caseTab: (id) => tid(`view-edit-case-tab-${id}`),

    // Casey AI button
    caseyButton: 'button[aria-label="Open theCaseWork Copilot"]',
    caseyPanel: 'textarea[aria-label="Message theCaseWork Copilot"]',

    // Required fields and Create
    caseNameError: inField('case-info-card-name-input', '.fui-Field__validationMessage'),
    retainedDateClear: tid('retained-date-clear'), // the app has no clear button here, so tests delete the text
    retainedByClear: '[data-testid="client-party-dropdown"] + button[aria-label="Clear selection"]',

    // Cancel and templates
    noTemplates: tid('add-case-apply-template-no-templates'),
    templateOptions: '[role="menu"] [role="menuitem"]:not([data-testid="add-case-apply-template-no-templates"])',
    clientsPagePath: 'account/clientsParties',
    clientRow: (name) => `//*[@role="row"][.//*[contains(@class,"fui-Persona__primaryText")][normalize-space()="${name}"]]`,
    clientActiveCases: '[role="gridcell"]:nth-of-type(4)', // inside a client row
};

export const ADD_TASK = {
    homePath: '', // https://app.thecasework.com/ (same as BASE_URL)
    openButton: tid('tasks-card-add-task-button'),
    window: dialogWith('task-dialog-save-button'),
    header: inDialog('.fui-DialogTitle'),

    title: tid('editable-label-title'),
    titleError: inDialog('.fui-DialogTitle .fui-Field__validationMessage'),
    assignedTo: inDialog('[data-testid="user-filter-menu"]'),
    billable: inDialog('input[name="billable"]'),
    billableLabel: tid('task-dialog-billable-button'),

    tabDetails: dialogTab('Details'),
    tabDiscussion: dialogTab('Discussion'),
    tabDocuments: dialogTab('Documents'),

    description: tid('task-dialog-textarea'),
    descriptionCount: inField('task-dialog-textarea', '.fui-Field__hint'),
    descriptionError: inField('task-dialog-textarea', '.fui-Field__validationMessage'),
    results: tid('task-dialog-results'),
    resultsCount: inField('task-dialog-results', '.fui-Field__hint'),
    dueBy: tid('task-dialog-datepicker'),
    dueByIcon: '[data-testid="task-dialog-datepicker"] + [role="button"]',
    category: tid('task-dialog-category'),
    estimatedHours: tid('task-dialog-estimated-hours'),
    caseSelect: tid('case-filter-menu'),
    caseError: inField('case-filter-menu', '.fui-Field__validationMessage'),

    saveBtn: tid('task-dialog-save-button'),
    closeBtn: tid('task-dialog-cancel-button'),

    // Discussion and Documents tabs
    commentInput: inDialog('[data-testid="case-note-input"]'),
    commentPost: inDialog('[data-testid="case-note-add-button"]'),
    comments: inDialog('.fui-Persona__avatar'), // one author picture per comment
    commentText: (text) => `//*[@role="dialog"]//span[normalize-space()="${text}"]`,
    documentsArea: inDialog('[role="grid"]'),

    // Saved tasks are listed on their case's Tasks tab. (The dashboard's task list can leave out
    // tasks that have no due date or that belong to someone else.)
    taskRow: (title) => `//*[@role="row"][contains(., "${title}")]`,
    editTask: (title) => `//*[@role="row"][contains(., "${title}")]//button[@aria-label="Edit Task"]`,
};
