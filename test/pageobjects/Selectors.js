// Every selector for the New Case and Add Task tests lives here.
// The data-testid values are PLACEHOLDERS. When you get the real selectors,
// change them here and nothing else needs to move.

const tid = (id) => `[data-testid="${id}"]`;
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
    successToast: tid('toast-success'),
    errorToast: tid('toast-error'),
};

export const NEW_CASE = {
    casesPagePath: 'cases', // https://app.thecasework.com/cases
    openButton: tid('cases-page-create-case-button'),
    // The window itself has no data-testid, so its "New Case" heading shows whether it's open.
    window: '//span[contains(@class,"fui-Title2")][normalize-space()="New Case"]',
    title: '//span[contains(@class,"fui-Title2")][normalize-space()="New Case"]',

    // Header buttons
    applyTemplate: tid('add-case-apply-template'),
    createBtn: tid('add-case-create-button'),
    cancelBtn: tid('add-case-cancel-button'),

    // Section headings
    sectionCaseInfo: tid('case-info-card'),
    sectionAssigned: tid('section-assigned-to'),
    sectionAffiliated: tid('section-affiliated-parties'),
    sectionNotes: tid('section-notes'),
    sectionEvents: tid('section-events'),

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
    fixedFee: tid('fixed-fee'),

    // Contacts card
    contactsCard: '//*[@data-testid="case-info-card"]//span[text()="Contacts"]',
    contactItems: tid('contact-item'),
    addContact: tid('party-control-add-contact-button'),
    contactSlider: tid('contact-create-slider'),
    contactName: tid('contact-name'),
    contactCreate: tid('contact-create'),
    contactCancel: tid('contact-cancel'),

    // Assigned To
    assignCase: tid('assign-case'),
    userPicker: tid('user-picker'),
    userPickerConfirm: tid('user-picker-confirm'),
    userPickerClose: tid('user-picker-close'),
    assignedUsers: tid('assigned-user'),
    removeAssigned: (name) => `//*[@data-testid="assigned-user"][contains(., "${name}")]//button`,

    // Affiliated Parties
    addAffiliated: tid('add-affiliated-party'),
    partyName: tid('party-name'),
    partyRole: tid('party-role'),
    partySave: tid('party-save'),
    partyCancel: tid('party-cancel'),
    partyErrors: '.party-form .field-error', // TODO
    parties: tid('affiliated-party'),
    removeParty: (name) => `//*[@data-testid="affiliated-party"][contains(., "${name}")]//button`,
    duplicateWarning: tid('duplicate-warning'),

    // Notes
    noteText: tid('note-text'),
    noteCount: tid('note-count'),
    addNote: tid('add-note'),

    // Events
    noEvents: '//*[text()[normalize-space()="No Events Scheduled yet"]]', // the element holding the text itself
    addEvent: tid('add-event'),
    eventForm: tid('event-form'),
    eventTitle: tid('event-title'),
    eventStart: tid('event-start'),
    eventEnd: tid('event-end'),
    eventUser: tid('event-user'),
    eventOtherInputs: '[data-testid="event-form"] input[type="text"]:not([data-testid="event-title"])', // TODO
    eventBillable: tid('event-billable'),
    eventCheckboxes: '[data-testid="event-form"] input[type="checkbox"]:not([data-testid="event-billable"])', // TODO
    eventDiscussion: tid('event-discussion-tab'),
    eventComment: tid('event-comment'),
    eventSave: tid('event-save'),
    eventErrors: '[data-testid="event-form"] .field-error', // TODO
    fieldErrors: '.field-error', // TODO: any field error message in the window (use with $$)
    eventItems: tid('event-item'),
    deleteEvent: (title) => `//*[@data-testid="event-item"][contains(., "${title}")]//button[@aria-label="Delete"]`,

    // Case list and opened case
    caseListSearch: tid('case-search'),
    caseRow: (name) => `//*[@data-testid="case-row"][contains(., "${name}")]`,
    caseHeaderName: tid('case-header-name'),

    // Casey AI button
    caseyButton: tid('casey-button'),
    caseyPanel: tid('casey-panel'),

    // Required fields and Create
    caseNameError: tid('case-name-error'),
    retainedDateClear: tid('retained-date-clear'),
    retainedByClear: '[data-testid="client-party-dropdown"] + button[aria-label="Clear selection"]',

    // Cancel and templates
    noTemplates: tid('no-templates'),
    templateOptions: tid('template-option'),
    discardPrompt: tid('discard-prompt'),
    discardConfirm: tid('discard-confirm'),
    clientsPagePath: 'account/clientsParties',
    clientRow: (name) => `//*[@data-testid="client-row"][contains(., "${name}")]`,
    clientActiveCases: tid('client-active-cases'), // inside a client row
};

export const ADD_TASK = {
    homePath: '', // https://app.thecasework.com/ (same as BASE_URL)
    openButton: tid('add-task-button'),
    window: tid('add-task-window'),
    header: tid('add-task-header'),

    title: tid('task-title'),
    titleError: tid('task-title-error'),
    assignedTo: tid('task-assigned-to'),
    billable: tid('task-billable'),
    billableLabel: tid('task-billable-label'),

    tabDetails: tid('tab-details'),
    tabDiscussion: tid('tab-discussion'),
    tabDocuments: tid('tab-documents'),

    description: tid('task-description'),
    descriptionCount: tid('task-description-count'),
    descriptionError: tid('task-description-error'),
    results: tid('task-results'),
    resultsCount: tid('task-results-count'),
    dueBy: tid('task-due-by'),
    dueByIcon: tid('task-due-by-picker'),
    category: tid('task-category'),
    estimatedHours: tid('task-estimated-hours'),
    caseSelect: tid('task-case'),
    caseError: tid('task-case-error'),

    saveBtn: tid('task-save'),
    closeBtn: tid('task-close'),

    // Discussion and Documents tabs
    commentInput: tid('task-comment'),
    commentPost: tid('task-comment-post'),
    comments: tid('task-comment-item'),
    documentsArea: tid('task-documents'),

    // Where saved tasks are listed
    taskRow: (title) => `//*[@data-testid="task-row"][contains(., "${title}")]`,
    taskSearch: tid('task-search'),
};
